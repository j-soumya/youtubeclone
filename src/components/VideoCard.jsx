const VideoCard = ({ info }) => {
    const { snippet, statistics } = info;
    const { title, channelTitle, thumbnails } = snippet;
    console.log(info);
    // provide default values to avoid errors if data is missing
    return (
        <div className="p-2 m-2 w-76 shadow-lg">
            <img src={thumbnails.medium.url} alt="video thumbnail" />
            <ul>
                <li className="font-bold py-2">{title}</li>
                <li>{channelTitle}</li>
                <li>{statistics.viewCount} views</li>
            </ul>
        </div>
    );
};

export const AdVideoCard = ({ info }) => {
    return (
        <div className="border border-black p-1 m-1">
            <VideoCard info={info} />
        </div>
    )
}

export default VideoCard;