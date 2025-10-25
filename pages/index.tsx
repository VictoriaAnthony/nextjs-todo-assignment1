import { useEffect, useState } from 'react'
import Cookies from 'js-cookie'

type Todo = { id: string; text: string; done: boolean }

function useOfflineTodos() {
  const [todos, setTodos] = useState<Todo[]>([])
  useEffect(() => {
    const raw = localStorage.getItem('todos_v1')
    if (raw) setTodos(JSON.parse(raw))
  }, [])
  useEffect(() => {
    localStorage.setItem('todos_v1', JSON.stringify(todos))
  }, [todos])
  return { todos, setTodos }
}

export default function Home() {
  const { todos, setTodos } = useOfflineTodos()
  const [text, setText] = useState('')
  const [user, setUser] = useState<string | null>(null)

  useEffect(() => {
    setUser(Cookies.get('user') || null)
    // register service worker for offline sync (if supported)
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(console.error)
    }
  }, [])

  function add() {
    if (!text.trim()) return
    const t = { id: Date.now().toString(), text: text.trim(), done: false }
    setTodos([t, ...todos])
    setText('')
  }
  function toggle(id: string) {
    setTodos(todos.map(t => t.id === id ? {...t, done: !t.done} : t))
  }
  function remove(id: string) {
    setTodos(todos.filter(t => t.id !== id))
  }
  function login() {
    const name = prompt('Enter a display name (mock login):') || 'student'
    Cookies.set('user', name, { expires: 7 })
    setUser(name)
  }
  function logout() {
    Cookies.remove('user')
    setUser(null)
  }

  return (
    <div style={{maxWidth:800,margin:'24px auto',fontFamily:'Inter, Arial'}}>
      <h1>Next.js + TypeScript Todo (assignment)</h1>
      <p>Features: mock authentication, offline sync via localStorage + service worker, instructions to deploy.</p>
      <div style={{marginBottom:12}}>
        {user ? (
          <div>
            Signed in as <b>{user}</b> <button onClick={logout}>Sign out</button>
          </div>
        ) : (
          <button onClick={login}>Sign in (mock)</button>
        )}
      </div>

      <div style={{display:'flex',gap:8,marginBottom:12}}>
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="New todo" style={{flex:1}}/>
        <button onClick={add}>Add</button>
      </div>

      <ul style={{listStyle:'none',padding:0}}>
        {todos.map(t => (
          <li key={t.id} style={{padding:8, border:'1px solid #eee', marginBottom:8, borderRadius:6, display:'flex',justifyContent:'space-between'}}>
            <div>
              <input type="checkbox" checked={t.done} onChange={()=>toggle(t.id)} />{' '}
              <span style={{textDecoration: t.done ? 'line-through' : 'none'}}>{t.text}</span>
            </div>
            <div><button onClick={()=>remove(t.id)}>Delete</button></div>
          </li>
        ))}
      </ul>

      <footer style={{marginTop:24,fontSize:13,color:'#666'}}>
        <div>To submit: push this folder to a GitHub repo and deploy the project to Vercel. See README included.</div>
      </footer>
    </div>
  )
}
