import React, { useEffect } from 'react'
import { getPhotos, getVideos } from '../api/mediaAPI';
import { setResults, setLoading, setQuery, setActiveTabs, setError } from '../redux/features/searchSlice';
import { useDispatch, useSelector } from 'react-redux';
import ResultCard from './ResultCard';
function ResultGrid() {
    const { query, loding, results, activeTab, error } = useSelector((store) => store.search);

    const dispatch = useDispatch();
    useEffect(() => {
        const getData = async () => {
            try {
                if(!query)return;
                dispatch(setLoading());
                let data = [];
                if (activeTab == 'Photos') {
                    let res = await getPhotos(query);
                    data = res.results.map((items) => ({
                        id: items.id,
                        title: items.alt_description,
                        type: 'Photo',
                        thumbnail: items.urls.small,
                        src: items.urls.full,
                        url:items.links.html
                    }));
                }
                if (activeTab == 'Videos') {
                    let res = await getVideos(query);
                    data = res.videos.map((items) => ({
                        id: items.id,
                        title: items.user.name,
                        type: 'Video',
                        thumbnail: items.image,
                        src: items.video_files[0].link,
                        url:items.url
                    }));
                }
                dispatch(setResults(data));
            }
            catch (error) {
                dispatch(setError(error));
            }
        }
        getData()
    }, [query, activeTab,dispatch]
    );

    if (error) return <h1>Un error occurs...</h1>
    if (loding) return <h1 className='text-center justify-center items-center'>Loding...</h1>
    return (
        <div className='flex flex-wrap gap-4 overflow-auto p-10 justify-between'>
            {results.map((item, idx) => {
                return <div key={idx}>
                    <ResultCard item={item} />
                </div>
            })}
        </div>
    )
}

export default ResultGrid