import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Head from './components/Head'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Body from './components/Body'
import { Provider } from 'react-redux'
import store from './utils/store'
import MainContainer from './components/MainContainer'
import WatchPage from './components/WatchPage'

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
    children: [
      {
        path: "/",
        element: <MainContainer />,
      },
      {
        path: "watch",
        element: <WatchPage />,
      },
    ]
  }
]);

function App() {

  return (
    <div>
      <Provider store={store}>
     <Head />
     <RouterProvider router={appRouter} />
     </Provider>
    </div>
  )
}

 {/**
         *
         * Head
         * Body
         *  Sidebar
         *    MenuItems
         *  MainContainer
         *    ButtonsList
         *    VideoContainer
         *      VideoCard
         *
         *
         */}

export default App
