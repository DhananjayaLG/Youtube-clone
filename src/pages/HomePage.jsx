import React, { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import useAppStore from '../store/useAppStore'
import VideoCard from '../components/VideoCard'
import kittenVideo from '../assets/kittens.mp4'
import thumbnail from '../assets/kittens2.png'
import { fetchPopularVideos } from '../api/youtube'
const HomePage = () => {
    const {setSideBarSelectedOption,isSidebarOpened}=useAppStore()
    const [videos,setVideos]=useState([])
    useEffect(()=>{
        setSideBarSelectedOption("Home")
    },[])
    useEffect(()=>{
        const fetchData=async()=>{
            try {
                const data=await fetchPopularVideos()
                console.log(data)
                setVideos(data)
            } catch (error) {
                console.log(error)
            }
        }
        fetchData()
    },[])
  return (
    <div className='flex bg-black'>
        <div className='fixed z-10'>
            <Sidebar/>
        </div>
        
        <div className={`${isSidebarOpened?"pl-68":"pl-18"} mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 overflow-x-hidden `}>
            {videos.map((video,index)=>(
                <div key={index}>
                    <VideoCard
                        videoId={video.id}
                        thumbnail={video.snippet?.thumbnails?.high?.url}
                        duration={video.contentDetails?.duration}
                        title={video.snippet?.title}
                        channel={video.snippet?.channelTitle}
                        channelId={video.snippet?.channelId}
                        views={video.statistics?.viewCount || "N/A"}
                        time={video.snippet?.publishedAt}
                    />
                </div>
            ))}
            
            
        </div>
        
    </div>
  )
}

export default HomePage

// import React, { useEffect, useState } from 'react'
// import Sidebar from '../components/Sidebar'
// import useAppStore from '../store/useAppStore'
// import VideoCard from '../components/VideoCard'
// import kittenVideo from '../assets/kittens.mp4'
// import thumbnail from '../assets/kittens2.png'
// import { fetchPopularVideos } from '../api/youtube'
// const HomePage = () => {
//     const {setSideBarSelectedOption,isSidebarOpened}=useAppStore()
//     const [videos,setVideos]=useState([])
//     useEffect(()=>{
//         setSideBarSelectedOption("Home")
//     },[])
//     useEffect(()=>{
//         const fetchData=async()=>{
//             try {
//                 const data=await fetchPopularVideos()
//                 console.log(data)
//                 setVideos(data)
//             } catch (error) {
//                 console.log(error)
//             }
//         }
//         fetchData()
//     },[])
//   return (
//     <div className='flex bg-black'>
//         <div className='fixed z-10'>
//             <Sidebar/>
//         </div>
        
//         <div className={`${isSidebarOpened?"pl-68":"pl-18"} mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 overflow-x-hidden `}>
//             {videos.map((video,index)=>(
//                 <div key={index}>
//                     <VideoCard
//                         videoUrl={`blob:https://www.youtube.com/${
//                             video.id?.videoId || video.etag
//                         }`}
//                         thumbnail={video.snippet?.thumbnails?.medium?.url}
//                         title={video.snippet?.title}
//                         channel={video.snippet?.channelTitle}
//                         views={video.statistics?.viewCount || "N/A"}
//                     />
//                 </div>
//             ))}
            
            
//         </div>
        
//     </div>
//   )
// }

// export default HomePage

