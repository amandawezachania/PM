import axios from "axios";

const phasegraph = axios.create({
  baseURL: process.env.PHASEGRAPH_URL,
  timeout: 5000,
});

export default phasegraph;
