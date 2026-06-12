module.exports = (schema, key = 'body') => (req, _res, next) => {
  const result = schema.safeParse(req[key]);
  if (!result.success) {
    const msg = result.error.issues.map((i) => i.message).join(', ');
    const e = new Error(msg); e.status = 400; return next(e);
  }
  req[key] = result.data;
  next();
};
