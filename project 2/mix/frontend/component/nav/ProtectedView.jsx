import { Outlet, useNavigate } from "react-router"

function ProtectedView() {
    const navigate = useNavigate()
    const token = localStorage.getItem('Bearer')

  return (
    <div>
        {token? <Outlet/> : navigate('/')}
    </div>
  )
}

export default ProtectedView