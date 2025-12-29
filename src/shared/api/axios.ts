import axios from 'axios'

const apiUrl = 'https://api.spaceflightnewsapi.net/v4'

export const api = axios.create({
  baseURL: apiUrl,
  timeout: 10000
})
