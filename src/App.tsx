import './App.css'
import Button from './components/Button'
import Post from './components/Post'
import Posts from './components/Posts'

function App() {

  return (
    <>
    <div className='flex flex-col items-center p-2 gap-10'>
      <Button/>
      <Posts/>
      <Post/>
    </div>
    </>
  )
}

export default App
