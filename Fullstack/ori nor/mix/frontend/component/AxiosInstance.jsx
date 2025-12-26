import axios from 'axios'
const AxiosInstance = axios.create({
  baseURL: 'http://localhost/api/',
  // baseURL: 'http://127.0.0.1:8000/api/', //local
  withCredentials: true,  // ADD THIS
  timeout: 5000,
  headers: {'Content-Type': 'application/json',
            accept : 'application/json',
  },
});
AxiosInstance.interceptors.request.use(
  (config)=>{

    const token = localStorage.getItem('Bearer');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('Token attached:', token.substring(0, 20) + '...')
    } else {
      console.warn('No token found in localStorage');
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
      console.error('Authentication failed:', error.response.data);
      localStorage.removeItem('Bearer')
      localStorage.removeItem('email');
    }
    return Promise.reject(error);  // ADD THIS to properly handle errors

  }
)
export default AxiosInstance
