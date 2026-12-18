const allowedActions = new Set(["downloadAwardsCategoryCSV", "downloadCSV", "downloadIDHCSV", "nextSlide", "prevSlide", "updateDownloadLink", "updateDownloadLink2", "updateHtsCodeDropdown", "updateSecondDropdown", "updateSecondDropdown2"]);

function dispatchPageActions(eventName) {
    document.addEventListener(eventName, (event) => {
        if (!(event.target instanceof Element)) return;

        const target = event.target.closest(`[data-page-actions-${eventName}]`);
        if (!target) return;

        const serializedActions = target.getAttribute(`data-page-actions-${eventName}`);
        const actions = JSON.parse(serializedActions);
        for (const action of actions) {
            if (!allowedActions.has(action.name)) {
                throw new Error(`Unsupported page action: ${action.name}`);
            }
            const handler = window[action.name];
            if (typeof handler !== 'function') {
                throw new TypeError(`Page action is not available: ${action.name}`);
            }
            handler(...action.args);
        }
    });
}

dispatchPageActions('click');
dispatchPageActions('change');
