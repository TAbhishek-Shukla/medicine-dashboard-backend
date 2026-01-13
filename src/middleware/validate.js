import { log } from "console";

export const validate = (schema) => (req, res, next) => {

  const parsed = schema.safeParse({
    body: req.body,
    query: req.query,
    params: req.params,
  });
  
  if (!parsed.success) {
    const issues = parsed.error.issues.map(i => ({ path: i.path.join("."), message: i.message }));
    return res.status(422).json({ error: "Validation failed", issues });
  }
  else{
    console.log('passed the validator');
    
  }
  if (parsed.data.body) req.body = parsed.data.body;
  if (parsed.data.params) req.params = parsed.data.params;
  if (parsed.data.query) Object.assign(req.query, parsed.data.query); 
  next();
};
