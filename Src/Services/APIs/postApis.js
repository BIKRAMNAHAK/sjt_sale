import {apiUrl} from '../helper';

export const postApi = async (endpoint, payload) => {
  const response = await fetch(apiUrl(endpoint), {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.message || 'Something went wrong');
  }

  return data;
};
