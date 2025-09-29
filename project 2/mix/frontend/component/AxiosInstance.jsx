import axios from 'axios'
const AxiosInstance = axios.create({
  baseURL: 'http://localhost/api/',
  withCredentials: true,  // ADD THIS
  timeout: 5000,
  headers: {'Content-Type': 'application/json',
            accept : 'application/json',
  },
});
AxiosInstance.interceptors.request.use(
  (config)=>{

    const token = localStorage.getItem('Bearer');
    {
      token?
      config.headers.Authorization = `Bearer ${token}`
      :
      delete config.headers.Authorization;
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
    return Promise.reject(error);  // ADD THIS to properly handle errors

  }
)
export default AxiosInstance
