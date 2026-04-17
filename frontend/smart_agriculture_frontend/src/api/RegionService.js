import axios from "axios";
import util from "../util/util";

// const BASE_URL = util.API_URL;
const BASE_URL = "http://localhost:5000/api";

export const regionService = {
    
    getAllRegions: async () => {
        const response = await axios.get(`${BASE_URL}/region/all`);
        if(!response) {
            throw new Error('Failed to fetch regions')
        }
        return response.data;
    },

    getRegionById: async (id) => {
        const response = await axios.get(`${BASE_URL}/region/${id}`);
        if(!response) {
            throw new Error('Failed to fetch region')
        }
        return response.data;
    }
}

/*
const BASE_URL = 'https://api.example.com';

export const userService = {
  getAllUsers: async () => {
    const response = await fetch(`${BASE_URL}/users`);
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    return response.json();
  },
  getUserById: async (id) => {
    // ... fetching logic for a single user
  }
};
*/