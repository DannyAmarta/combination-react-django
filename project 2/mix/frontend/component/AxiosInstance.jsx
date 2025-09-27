import axios from 'axios'
const AxiosInstance = axios.create({
  baseURL: 'http://localhost/api/',
  timeout: 5000,
  headers: {'Content-Type': 'application/json',
            accept : 'application/json',
  }
});
AxiosInstance.interceptors.request.use(
  (config)=>{
    const token = localStorage.getItem('Bearer')
    {
      token?
      config.headers.Authorization = `Bearer ${token}`
      :
      config.headers.Authorization = ``
   }
    return config
})
AxiosInstance.interceptors.response.use(
  (response)=>{
    return response
  },
  (error)=>{
    if(error.response && error.response.status === 401){
      localStorage.removeItem('Bearer')
    }
  }
)
export default AxiosInstance
