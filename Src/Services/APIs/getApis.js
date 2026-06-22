import {apiUrl} from '../helper';

export const getApi = async endpoint => {
  const response = await fetch(apiUrl(endpoint));
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.message || 'Something went wrong');
  }

  return data;
};
