/*
  REACT CONCEPTS
  - Props          : role decides the title ("User Profile" / "Admin Profile").
  - useRef         : file.current gives direct access to the hidden <input type="file">,
                     so clicking the circle can open the file chooser.
  - useState       : email, avatar, msg (separate small pieces of state).
  - FileReader     : turns the chosen picture into a data URL so it can be previewed at once.
  - Read-only inputs: username and role are shown but cannot be edited.
  - Context        : updateUser() refreshes the user stored in AuthContext after saving.
*/
import { useRef, useState } from 'react'
import Layout from '../components/Layout.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { profileApi } from '../api/mockApi.js'

export default function Profile({ role }) {
  const admin = role === 'admin'
  const { user, updateUser } = useAuth()
  const [email, setEmail] = useState(user.email || '')
  const [avatar, setAvatar] = useState(user.avatar || '')
  const [msg, setMsg] = useState('')
  const file = useRef()

  const pick = (e) => {
    const f = e.target.files[0]
    if (!f) return
    const r = new FileReader()
    r.onload = () => setAvatar(r.result)
    r.readAsDataURL(f)
  }

  const save = async () => {
    updateUser(await profileApi.update(user.username, { email, avatar }))
    setMsg('Profile saved')
    setTimeout(() => setMsg(''), 1500)
  }

  return (
    <Layout width="max-w-lg">
      <h2 className="text-xl font-semibold mb-3">{admin ? 'Admin' : 'User'} Profile</h2>
      <div className="card p-4 space-y-3">
        <button onClick={() => file.current.click()} className="mx-auto w-[88px] h-[88px] rounded-full overflow-hidden bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-sm block">
          {avatar ? <img src={avatar} alt="avatar" className="w-full h-full object-cover" /> : 'Upload'}
        </button>
        <input ref={file} type="file" accept="image/*" hidden onChange={pick} />
        <input className="input" value={user.username} readOnly />
        <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input className="input" value={user.role} readOnly />
        <div className="flex items-center gap-3">
          <button onClick={save} className="btn">Save Profile</button>
          {msg && <span className="text-sm text-green-600">{msg}</span>}
        </div>
      </div>
    </Layout>
  )
}
