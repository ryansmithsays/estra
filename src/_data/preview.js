// True on the github.io preview address, where pages ask search engines not to list them.
export default (process.env.PATH_PREFIX || "/") !== "/";
