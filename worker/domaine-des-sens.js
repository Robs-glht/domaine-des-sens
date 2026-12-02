import { handleEdit, withTextOverrides } from "./_edit/edit.js";

// Mode /edit : idem domainedesens, pour les 5 propositions.
const EDIT = {
  store: { type: "d1", binding: "DB" },
  auth: { type: "comptes", hint: "Connectez-vous pour corriger les textes du site." },
};

export default {
  async fetch(req, env) {
    const r = await handleEdit(req, env, EDIT);
    if (r) return r;
    const res = await env.ASSETS.fetch(req);
    return withTextOverrides(res, env, EDIT, new URL(req.url).pathname);
  },
};
