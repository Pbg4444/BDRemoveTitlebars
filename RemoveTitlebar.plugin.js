/**
 * @name RemoveTitlebar
 * @author Pbg4444
 * @description Forces fullscreen state by removing discords annoying titlebar.
 * @version 1
 */

module.exports = class RemoveTitlebar {
    start() {
        BdApi.DOM.addStyle("RemoveTitlebar-Styles", `[class*="-bar"] { display: none !important; }`);
        this.observer = new MutationObserver(() => this.runUpdate());
        this.observer.observe(document.body, {
            attributes: true,
            childList: true, 
            subtree: true,
            attributeFilter: ['data-fullscreen']
        });
        this.checkInterval = setInterval(() => this.runUpdate(), 1000);
        this.runUpdate();
    }


    runUpdate() {
        const target = document.querySelector('div[data-fullscreen]');
        if (target && target.getAttribute('data-fullscreen') !== "true") {
            target.setAttribute('data-fullscreen', "true");
            window.dispatchEvent(new Event('resize'));
        }
    }

    stop() {
        BdApi.DOM.removeStyle("RemoveTitlebar-Styles");
        if (this.observer) this.observer.disconnect();
    }
};
