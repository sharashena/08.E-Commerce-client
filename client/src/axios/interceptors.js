import { api } from "./index";

api.interceptors.request.use(
  req => {
    req.headers.Accept = "application/json";
    if (!(req.data instanceof FormData)) {
      req.headers["Content-Type"] = "application/json";
    }
    return req;
  },
  err => Promise.reject(err)
);

api.interceptors.response.use(
  res => res,
  err => {
    if (err.response) {
      return Promise.reject(err.response.data);
    }
    return Promise.reject({ success: false, message: "Network error" });
  }
);
