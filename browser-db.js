/* Static GitHub Pages data adapter. SQL.js opens the published snapshot in memory. */
async function loadPublishedData(){
    if(typeof initSqlJs!=='function')throw new Error('SQLite browser engine did not load');
    const base=new URL('./',location.href);
    const address=new URL('public.sqlite3',base);
    const [SQL,response]=await Promise.all([
        initSqlJs({locateFile:file=>new URL('vendor/'+file,base).href}),
        fetch(address,{cache:'no-cache'})
    ]);
    if(!response.ok)throw new Error(`Public database unavailable (${response.status})`);
    const database=new SQL.Database(new Uint8Array(await response.arrayBuffer()));
    try{
        database.run('PRAGMA query_only=ON');
        const values=sql=>database.exec(sql)[0]?.values||[];
        return {
            rows:values('SELECT date, agency, category, title, link FROM entries ORDER BY id'),
            agencies:Object.fromEntries(values('SELECT key, url FROM agencies')),
            dates:Object.fromEntries(values('SELECT key, url FROM date_urls')),
            exported:values("SELECT value FROM metadata WHERE key='exported_utc'")[0]?.[0]||''
        };
    }finally{database.close()}
}
