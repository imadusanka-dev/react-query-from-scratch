import { usePosts } from './hooks/usePosts.js'

function App() {
  const { data, status } = usePosts()

  return (
    <>
      {status === 'pending' && <div>Loading...</div>}
      {status === 'error' && <div>Error occurred while fetching posts</div>}
      {status === 'success' && (
        <ul>
          {data.map(post => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ul>
      )}
    </>
  )
}

export default App
