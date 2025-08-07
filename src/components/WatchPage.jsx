import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { closeMenu } from "../utils/appSlice";
import { useDispatch } from "react-redux";
import CommentsContainer from "./CommentsContainer";

const WatchPage = () => {
    const dispatch = useDispatch();
    const [searchParams] = useSearchParams();
    console.log(searchParams.get("v")); // This will log the video ID from the URL

    useEffect(() => {
        dispatch(closeMenu());
    },[])
  return (
    <div>
    <div className="px-5 py-3">
      <iframe width="1200" height="600" 
      src={"https://www.youtube.com/embed/" + searchParams.get("v")}
      title="YouTube video player" 
      frameBorder="0" 
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
      referrerPolicy="strict-origin-when-cross-origin" 
      allowFullScreen></iframe>
    </div>
    <CommentsContainer />
    </div>
  );
};

export default WatchPage;
