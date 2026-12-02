const UNIBOOK_CONFIG = {
    supabaseUrl: "https://ubrkrppiscxtoivytujy.supabase.co",
    supabaseKey: "sb_publishable_oB7jZzyW2NMYxFLrq8nBbQ_Nq4Nq46v"
};

const REMEMBER_KEY = "unibook_remember_device";

function rememberDevice() {
    try {
        return localStorage.getItem(REMEMBER_KEY) !== "false";
    } catch (e) {
        return true;
    }
}

function setRememberDevice(remember) {
    try {
        localStorage.setItem(REMEMBER_KEY, remember ? "true" : "false");
    } catch (e) {  }
}

function sessionStore() {

    const keep = rememberDevice() ? window.localStorage : window.sessionStorage;
    return keep;
}

function makeSupabaseClient() {
    return window.supabase.createClient(UNIBOOK_CONFIG.supabaseUrl, UNIBOOK_CONFIG.supabaseKey, {
        auth: {
            storage: sessionStore(),
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    });
}

let sb = makeSupabaseClient();
