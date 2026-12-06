/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	const __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
/*!*********************!*\
  !*** ./src/code.ts ***!
  \*********************/
__webpack_require__.r(__webpack_exports__);
figma.showUI(__html__, { width: 320, height: 436, themeColors: true });
let pendingSave = Promise.resolve();
function saveSetting(key, value) {
    pendingSave = pendingSave
        .then(() => figma.clientStorage.setAsync(key, value))
        .catch(() => {
        figma.notify('Could not save plugin settings.', { error: true });
    });
}
async function loadSettings() {
    try {
        const [githubData, webhookData] = await Promise.all([
            figma.clientStorage.getAsync('githubData'),
            figma.clientStorage.getAsync('webhookData'),
        ]);
        const message = {
            type: 'settingsLoaded',
            settings: {
                githubData: githubData || null,
                webhookData: webhookData || null,
            },
        };
        figma.ui.postMessage(message);
    }
    catch (_a) {
        const message = { type: 'settingsError' };
        figma.ui.postMessage(message);
    }
}
figma.ui.onmessage = async (message) => {
    var _a;
    switch (message.type) {
        case 'loadSettings':
            await loadSettings();
            break;
        case 'setGithubData':
            saveSetting('githubData', message.githubData);
            break;
        case 'setWebhookData':
            saveSetting('webhookData', (_a = message.webhookData) !== null && _a !== void 0 ? _a : '');
            break;
        case 'cancel':
            await pendingSave;
            figma.closePlugin();
            break;
    }
};


/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29kZS5qcyIsIm1hcHBpbmdzIjoiOztVQUFBO1VBQ0E7Ozs7VUNEQTtVQUNBO1VBQ0Esb0NBQW9DLHdCQUF3QixpQkFBaUIsZ0JBQWdCLGVBQWU7VUFDNUcsRTs7Ozs7Ozs7QUNIQSx5QkFBeUIsNENBQTRDO0FBQ3JFO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSwwREFBMEQsYUFBYTtBQUN2RSxLQUFLO0FBQ0w7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsYUFBYTtBQUNiO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsMEJBQTBCO0FBQzFCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNVIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vaGVyb24taWNvbi1hdXRvbWF0aW9uL3dlYnBhY2svYm9vdHN0cmFwIiwid2VicGFjazovL2hlcm9uLWljb24tYXV0b21hdGlvbi93ZWJwYWNrL3J1bnRpbWUvbWFrZSBuYW1lc3BhY2Ugb2JqZWN0Iiwid2VicGFjazovL2hlcm9uLWljb24tYXV0b21hdGlvbi8uL3NyYy9jb2RlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIFRoZSByZXF1aXJlIHNjb3BlXG5jb25zdCBfX3dlYnBhY2tfcmVxdWlyZV9fID0ge307XG5cbiIsIi8vIGRlZmluZSBfX2VzTW9kdWxlIG9uIGV4cG9ydHNcbl9fd2VicGFja19yZXF1aXJlX18uciA9IChleHBvcnRzKSA9PiB7XG5cdE9iamVjdC5kZWZpbmVQcm9wZXJ0aWVzKGV4cG9ydHMsIHsgW1N5bWJvbC50b1N0cmluZ1RhZ106IHsgdmFsdWU6ICdNb2R1bGUnIH0sIF9fZXNNb2R1bGU6IHsgdmFsdWU6IHRydWUgfSB9KTtcbn07IiwiZmlnbWEuc2hvd1VJKF9faHRtbF9fLCB7IHdpZHRoOiAzMjAsIGhlaWdodDogNDM2LCB0aGVtZUNvbG9yczogdHJ1ZSB9KTtcbmxldCBwZW5kaW5nU2F2ZSA9IFByb21pc2UucmVzb2x2ZSgpO1xuZnVuY3Rpb24gc2F2ZVNldHRpbmcoa2V5LCB2YWx1ZSkge1xuICAgIHBlbmRpbmdTYXZlID0gcGVuZGluZ1NhdmVcbiAgICAgICAgLnRoZW4oKCkgPT4gZmlnbWEuY2xpZW50U3RvcmFnZS5zZXRBc3luYyhrZXksIHZhbHVlKSlcbiAgICAgICAgLmNhdGNoKCgpID0+IHtcbiAgICAgICAgZmlnbWEubm90aWZ5KCdDb3VsZCBub3Qgc2F2ZSBwbHVnaW4gc2V0dGluZ3MuJywgeyBlcnJvcjogdHJ1ZSB9KTtcbiAgICB9KTtcbn1cbmFzeW5jIGZ1bmN0aW9uIGxvYWRTZXR0aW5ncygpIHtcbiAgICB0cnkge1xuICAgICAgICBjb25zdCBbZ2l0aHViRGF0YSwgd2ViaG9va0RhdGFdID0gYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgICAgICAgICAgZmlnbWEuY2xpZW50U3RvcmFnZS5nZXRBc3luYygnZ2l0aHViRGF0YScpLFxuICAgICAgICAgICAgZmlnbWEuY2xpZW50U3RvcmFnZS5nZXRBc3luYygnd2ViaG9va0RhdGEnKSxcbiAgICAgICAgXSk7XG4gICAgICAgIGNvbnN0IG1lc3NhZ2UgPSB7XG4gICAgICAgICAgICB0eXBlOiAnc2V0dGluZ3NMb2FkZWQnLFxuICAgICAgICAgICAgc2V0dGluZ3M6IHtcbiAgICAgICAgICAgICAgICBnaXRodWJEYXRhOiBnaXRodWJEYXRhIHx8IG51bGwsXG4gICAgICAgICAgICAgICAgd2ViaG9va0RhdGE6IHdlYmhvb2tEYXRhIHx8IG51bGwsXG4gICAgICAgICAgICB9LFxuICAgICAgICB9O1xuICAgICAgICBmaWdtYS51aS5wb3N0TWVzc2FnZShtZXNzYWdlKTtcbiAgICB9XG4gICAgY2F0Y2ggKF9hKSB7XG4gICAgICAgIGNvbnN0IG1lc3NhZ2UgPSB7IHR5cGU6ICdzZXR0aW5nc0Vycm9yJyB9O1xuICAgICAgICBmaWdtYS51aS5wb3N0TWVzc2FnZShtZXNzYWdlKTtcbiAgICB9XG59XG5maWdtYS51aS5vbm1lc3NhZ2UgPSBhc3luYyAobWVzc2FnZSkgPT4ge1xuICAgIHZhciBfYTtcbiAgICBzd2l0Y2ggKG1lc3NhZ2UudHlwZSkge1xuICAgICAgICBjYXNlICdsb2FkU2V0dGluZ3MnOlxuICAgICAgICAgICAgYXdhaXQgbG9hZFNldHRpbmdzKCk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnc2V0R2l0aHViRGF0YSc6XG4gICAgICAgICAgICBzYXZlU2V0dGluZygnZ2l0aHViRGF0YScsIG1lc3NhZ2UuZ2l0aHViRGF0YSk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnc2V0V2ViaG9va0RhdGEnOlxuICAgICAgICAgICAgc2F2ZVNldHRpbmcoJ3dlYmhvb2tEYXRhJywgKF9hID0gbWVzc2FnZS53ZWJob29rRGF0YSkgIT09IG51bGwgJiYgX2EgIT09IHZvaWQgMCA/IF9hIDogJycpO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ2NhbmNlbCc6XG4gICAgICAgICAgICBhd2FpdCBwZW5kaW5nU2F2ZTtcbiAgICAgICAgICAgIGZpZ21hLmNsb3NlUGx1Z2luKCk7XG4gICAgICAgICAgICBicmVhaztcbiAgICB9XG59O1xuZXhwb3J0IHt9O1xuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9