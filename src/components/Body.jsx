
import { Outlet } from "react-router"
import Sidebar from "./Sidebar"

const Body = () => {
  return (
    <div className="flex">
      <Sidebar />
      <Outlet />
   
      {/* Outlet will render the child components like MainContainer or WatchPage */}
      {/* This allows the parent Body component to render different child components based on the route */}
      {/* For example, if the route is "/", MainContainer will be rendered */}
      {/* If the route is "/watch", WatchPage will be rendered */}
      {/* This is useful for creating a layout where the sidebar remains constant while the main content changes */}
    </div>
  )
}

export default Body
