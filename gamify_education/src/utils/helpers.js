export const uid = () => Math.random().toString(36).slice(2, 9);

export const formatDate = (d) => {
  const dt = d instanceof Date ? d : new Date(d);
  return dt.toLocaleDateString();
};
