import axios from 'axios'
const AxiosInstance = axios.create({
  baseURL: 'http://127.0.0.1:8000/',
  timeout: 5000,
  headers: {'Content-Type': 'application/json',
            accept : 'application/json',
  }
});
axios.interceptors.request.use(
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
axios.interceptors.response.use(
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
