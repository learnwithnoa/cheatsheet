// Checks that Hibi's database rules must always pass before they're published (Dec 24 2026). Made-up people only.
// Runs on GitHub (.github/workflows/firestore-rules.yml) against Google's local test copy of the database, never the real one.
import { readFileSync } from "node:fs";
import { initializeTestEnvironment, assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, getDocs, setLogLevel } from "firebase/firestore";
setLogLevel("silent");
const NOA = "J8D2tjQmBaaA2QN730tSfSrjfm73", A = "ana@example.com", B = "beto@example.com", C = "caro@example.com";
const env = await initializeTestEnvironment({ projectId: "demo-hibi", firestore: { rules: readFileSync(process.argv[2], "utf8") } });
const as = (uid, email, prov = "google.com", ver = true) => env.authenticatedContext(uid, { email, email_verified: ver, firebase: { sign_in_provider: prov } }).firestore();
await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(), put = (p, v) => setDoc(doc(d, p), v);
  await put("access/" + A, { name: "Ana" }); await put("access/" + B, { name: "Beto" });
  for (const u of ["ua", "ub"]) { await put("users/" + u, { name: u, email: u === "ua" ? A : B }); await put(`users/${u}/data/ncs-words`, { json: "[]" }); await put("roles/" + u, { club: true }); await put("park/" + u, { on: true }); }
  await put(`users/${NOA}/data/t-policies`, { json: "[]" }); await put("clubPublic/parkroles", { json: "{}" }); await put("clubAccess/ub", { on: true }); await put("clubPosts/p1", { uid: "ub", json: "{}", likes: [] }); });
const ana = as("ua", A), beto = as("ub", B), caro = as("uc", C), fake = as("ux", A, "password", false), noa = as(NOA, "learnwithnoa@gmail.com"),
  helper = as("uh", "nightly-helper@learnwithnoa-cheatsheet.firebaseapp.com", "password", false), nobody = env.unauthenticatedContext().firestore();
const T = [
  ["your own account with your own email", 1, () => setDoc(doc(ana, "users/ua"), { name: "Ana", email: A, waiting: false }, { merge: true })],
  ["the same email in capitals", 1, () => setDoc(doc(ana, "users/ua"), { email: "Ana@Example.com" }, { merge: true })],
  ["changing only your nickname", 1, () => setDoc(doc(ana, "users/ua"), { nick: "Ani" }, { merge: true })],
  ["a new person signing in for the first time", 1, () => setDoc(doc(caro, "users/uc"), { name: "Caro", email: C, waiting: true }, { merge: true })],
  ["using someone else's email", 0, () => setDoc(doc(ana, "users/ua"), { email: B }, { merge: true })],
  ["an email without Google's sign-in", 0, () => setDoc(doc(fake, "users/ux"), { name: "x", email: A })],
  ["writing in someone else's account", 0, () => setDoc(doc(ana, "users/ub"), { name: "x" }, { merge: true })],
  ["your own words", 1, () => setDoc(doc(ana, "users/ua/data/ncs-words"), { json: "[1]" })],
  ["reading all your own data", 1, () => getDocs(collection(ana, "users/ua/data"))],
  ["someone else's words", 0, () => getDoc(doc(ana, "users/ub/data/ncs-words"))],
  ["Noa's private data", 0, () => getDoc(doc(ana, `users/${NOA}/data/t-policies`))],
  ["Noa reads everyone", 1, () => getDocs(collection(noa, "users"))],
  ["Noa reads a student's words", 1, () => getDoc(doc(noa, "users/ua/data/ncs-words"))],
  ["your own role", 1, () => getDoc(doc(ana, "roles/ua"))],
  ["someone else's role", 0, () => getDoc(doc(ana, "roles/ub"))],
  ["the list of roles", 0, () => getDocs(collection(ana, "roles"))],
  ["Noa reads the roles", 1, () => getDocs(collection(noa, "roles"))],
  ["the helper reads the roles", 1, () => getDocs(collection(helper, "roles"))],
  ["the helper reads the accounts", 1, () => getDocs(collection(helper, "users"))],
  ["changing your own role", 0, () => updateDoc(doc(ana, "roles/ua"), { club: true })],
  ["the park, let in", 1, () => getDocs(collection(ana, "park"))],
  ["the park's short list, let in", 1, () => getDoc(doc(ana, "clubPublic/parkroles"))],
  ["writing the park's short list", 0, () => setDoc(doc(ana, "clubPublic/parkroles"), { json: "{}" })],
  ["Noa writes the park's short list", 1, () => setDoc(doc(noa, "clubPublic/parkroles"), { json: "{}" })],
  ["the park, not let in", 0, () => getDocs(collection(caro, "park"))],
  ["the park, a let-in email without Google's sign-in", 0, () => getDocs(collection(fake, "park"))],
  ["checking your own access", 1, () => getDoc(doc(ana, "access/" + A))],
  ["giving yourself access", 0, () => setDoc(doc(caro, "access/" + C), { name: "x" })],
  ["giving yourself the club", 0, () => setDoc(doc(ana, "clubAccess/ua"), { on: true })],
  ["the club wall, not a member", 0, () => getDoc(doc(ana, "clubPosts/p1"))],
  ["the club wall, a member", 1, () => getDoc(doc(beto, "clubPosts/p1"))],
  ["a stranger", 0, () => getDoc(doc(nobody, "users/ua"))],
  ["a stranger reading the park", 0, () => getDocs(collection(nobody, "park"))],
];
let bad = 0;
for (const [name, ok, f] of T) { try { await (ok ? assertSucceeds(f()) : assertFails(f())); } catch (e) { bad++; console.log("FAIL (" + (ok ? "should be allowed" : "should be refused") + "): " + name); } }
console.log(bad ? `rule checks: ${bad} of ${T.length} FAILED` : `rule checks: all ${T.length} passed`);
await env.cleanup(); process.exit(bad ? 1 : 0);
