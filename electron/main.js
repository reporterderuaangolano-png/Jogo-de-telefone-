const {app,BrowserWindow,shell,Menu}=require("electron");const path=require("path");const cfg=require("../app.config.json");app.setAppUserModelId(cfg.appId);
if(!app.requestSingleInstanceLock())app.quit();
let win;
function create(){
 win=new BrowserWindow({width:1000,height:780,minWidth:360,minHeight:560,backgroundColor:cfg.brandColor,title:cfg.appName,webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true,devTools:!app.isPackaged}});
 if(process.platform!=="darwin")Menu.setApplicationMenu(null);
 win.loadFile(path.join(__dirname,"..","www","index.html"));
 win.webContents.setWindowOpenHandler(({url})=>{if(/^https:\/\//.test(url))shell.openExternal(url);return{action:"deny"}});
 win.webContents.on("will-navigate",e=>e.preventDefault());
}
app.whenReady().then(()=>{create();app.on("activate",()=>{if(!BrowserWindow.getAllWindows().length)create()})});
app.on("second-instance",()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit()});
