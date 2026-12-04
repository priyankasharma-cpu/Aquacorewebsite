export const phoneRaw = "+18559224223";
export const phoneHref = `tel:${phoneRaw}`;
export const phoneDisplay = phoneRaw.replace(
  /^\+1(\d{3})(\d{3})(\d{4})$/,
  "($1) $2-$3",
);
