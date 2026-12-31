// ==UserScript==
// @name         知乎美化 · 2026 首页适配
// @version      0.1.22
// @author       sven
// @description  新版首页与搜索页宽屏、圆角卡片、隐藏搜索AI总结、4种暗色方案、评论配色、广告过滤、屏蔽首页文章、醒目标记盐选和付费回答、稳定的长回答预览及开关、回答列表下拉加载修复、左侧导航开关、隐藏看山狗、图片高度限制和滚动隐藏顶栏
// @match        *://www.zhihu.com/*
// @match        *://zhuanlan.zhihu.com/*
// @exclude      https://www.zhihu.com/signin*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAFo0lEQVR4nJWXT4hlVxHGf9/tJyYuzJtxIziQN8RBFDEtIWB0MW+Mi4CIk4UuAtqvAxPcqAkJRNxMshDUTc8s3TjdO3c9QbIKod+o4CIuZtRFDEi3EIgEM/02jpPIPZ+LqnPv6TeB4IHLPfeeP1X11VdV54i2vewtOhaITcQDdEgdthAdINAGNkgd0IEVbwR17rAmx1TniSVil6e0V0UKgJc8pWdfG5yvwqRhs1FQIyQ3trvcpxsVGd4xf/gelO24yV0usK1VB6APOMDMKSADBShIBWNwj1WwjClAzLEL0CMc86jj9cl/LgRs8ZjCJvexH5r/xAuJa260TatG6DosIee4lHO0ZnWDXH5bgYQ8uql122Iis2Xnj4JtRH675AIHMAQKuAsdrLV3dYXTwQ7Bir1jrzJ+Wyw698yVkLmgxgVg+PGjcPw8zD6JKcgFUcD94AoNa0eXkO600lVqXOPqPrPZNT6tjylYBRZfgp0n4GgFR7dDkEieeNys6ZPCBq4MCicXdFLWdIKBHtMFfC4JY8Hf/nxEyY0jmD+IM7Cgy77gxtto+jF4+NMj8+tY84YOLd8JnZJPpiDxI7shUigimJ2Gwxf5yLb9aryvffOj5+pXKbzJDxOVoIw7REkLhedno7+6CzffgdkpmE3z+5/Nrq7JJMfejc3bNj+TnT4tTyRtmLiAlARKliK09Uis2fsTPPcqvvwNdPlxuP4mbO+P4aQObz0cG958F77+mxMJh9kDcPh0IpCcUIerqycYuc8FGX7zczB/CI6O4cofAA9GjuRjUFhN2I0hmISlNFCUzCGMSkxqfFJw3XD6cXjuOt57A1YfpM/KSSEqY9zLo4w0psLsVnknyhkVYgNPMlRQh+qE63+GSsaBoK2VJcdTKTcKDLmhA/o1BDKFKzKl3aOJcoNBu3SHAAe4ahwwKgBkFRhdMMIc6Chzf+VphruT6urwZBh1aEQXjL/2fZidHoVP74/3xS8GP1IBLQ/hxuGonCLFxpZKjtTpDpRrSjYwYa2p4GcvoPm59ZFU5L54apvP4MZhY2XJMh1u+DB0Qk7ybaIR2EGHl34LV1/HGU5CsP8MbH4Gnvw1vPJX7G48pGw/OiLgyoEKf4PAYH0f6VtdIOAmlwCwugOrO0mDOHRodjrG/vGv9HvyQEprRwQjPB3rWg5oXBNR0A+Vf2wtJwDZaP5ZPL0fVv+B4zto5yJjKK6R0CUPMI7K6jUEsgpKGYqTwXpneGiExKnR4iuZ6d6Ggx/C7FNwdBuu/C6ROBmiUU/6PDuWhh9tEssQHxFQVlmP3wKfPY23Hotfe3+Eq8tYf/kJmE2jdK8pIPWJTDmJAFmq1We57iNnDQol9HWFDbr8rfg8eg+Wb8KV19DyrQjLa08hNal4/hD4l3D+LNr/HvhncPhC49+Ev5475DHfeUjjGrPt4jHY+upgvZOAPL0XRJ2fgwdPNS7IdvADuPgF7m15UDEDOhaXXKQT6RyAzTNw8DxMPxHWn/1p6ObMjc8+DjvfhVMvwOr9EcLjnwc6V38PL78Gq7vYG8PBxAqTzUbInJwoGtlbfA3tfCeEL/8G23sZEaAMIV99HW2egdW/m9Is/Mpf0O4bsPw7tY4os+OAbuUXHZKe8W3gVDLeEjr/uTgRHb0Hy7fyf0PUQd2YH4eZesrRmMBqDhF5gRFiIxSRQoGJxS0Kc8XNRSasHlqStOZ3Nf1aKVQzIKkMzeHTGZaRoEzWmyxIyw6zW6FRQ6c2NapC5pCjuAl5+Od7Tru41vxagEpTOeN0LAq7oe0lH0DeC6uVH0Lito03kbVUnmSrp+yE/967Y8dNfqEvdwD+L09a3BrgbqA/IZS4H4osLE3mHlDzYB30iUJ7XwwklrzPhXWk4ZIXdGxROM//g0ZbQrKXVza0EQcQiWNvcIuOXXbG6/n/AAwhLDO9HaqBAAAAAElFTkSuQmCC
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        window.onurlchange
// @sandbox      JavaScript
// @license      GPL-3.0 License
// @run-at       document-start
// @namespace    local.zhihu-beautify.2026
// ==/UserScript==

// 包含 X.I.U 编写的原始代码，按 GPL-3.0 许可修改。

(function() {
    'use strict';
    var menu_ALL = [
        ['menu_widescreenDisplay', '宽屏显示', '选择需要宽屏显示的页面，修改后立即生效并自动保存。', ''],
        ['menu_widescreenDisplayIndex', '首页', '宽屏显示', true],
        ['menu_widescreenDisplayQuestion', '问题页', '宽屏显示', true],
        ['menu_widescreenDisplaySearch', '搜索页、话题页', '宽屏显示', true],
        ['menu_widescreenDisplayCollection', '收藏页', '宽屏显示', true],
        ['menu_widescreenDisplayPost', '文章页（专栏）', '宽屏显示', true],
        ['menu_widescreenDisplayPeople', '用户主页', '用户主页', false],
        ['menu_widescreenDisplayWidth', '宽屏宽度', '宽屏宽度 (默认 1440，随窗口缩小)', '1440'],
        ['menu_widescreenDisplayQuestionFontSize', '问题页正文字号', '默认与主页一致，可按习惯放大', 'auto'],
        ['menu_darkMode', '暗黑模式', '暗黑模式', true],
        ['menu_darkModeFollowSystem', '暗黑模式跟随系统', '根据系统深浅色自动切换暗黑模式', false],
        ['menu_darkModeType', '暗黑模式切换（1~4）', '暗黑模式切换', 1],
        ['menu_picHeight', '调整图片最大高度', '调整图片最大高度', true],
        ['menu_postimg', '隐藏文章开头大图', '隐藏文章开头大图', true],
        ['menu_hideTitle', '向下翻时自动隐藏顶栏', '向下翻时自动隐藏顶栏', true],
        ['menu_showLeftNav', '显示左侧导航', '显示左侧导航', false],
        ['menu_hideArticles', '屏蔽首页文章', '屏蔽首页文章', true],
        ['menu_markPaidAnswers', '标记盐选和付费回答', '在标题或作者旁显示醒目的盐选、付费标识', true],
        ['menu_autoFoldAnswers', '列表自动折叠长回答', '问题列表使用摘要预览；单条回答页保留原生展开行为', true],
        ['menu_hideReward', '隐藏回答底部送礼物', '隐藏回答底部的送礼物/赞赏区域', false],
        ['menu_hideSelectionToolbar', '隐藏划词浮条', '隐藏划词及金句点评浮条', false]
    ], menu_ID = [];
    for (let i=0;i<menu_ALL.length;i++){ // 如果读取到的值为 null 就写入默认值
        if (GM_getValue(menu_ALL[i][0]) == null){GM_setValue(menu_ALL[i][0], menu_ALL[i][3])};
    }
    registerMenuCommand();
    if (window.onurlchange === undefined) {addUrlChangeEvent();} // Tampermonkey v4.11 版本添加的 onurlchange 事件 grant，可以监控 pjax 等网页的 URL 变化
    // 样式只在设置或路由改变时重建；异步内容仅处理新增/改变的子树。
    let updateTimer = 0;
    let layoutDirty = false, pageDirty = false;
    const changedRoots = new Set();
    let answerLoadTimer = 0, answerLoadAttempts = 0;
    const darkSchemeMedia = window.matchMedia?.('(prefers-color-scheme: dark)');
    function isDarkModeActive() {
        return menu_value('menu_darkModeFollowSystem') ? !!darkSchemeMedia?.matches : !!menu_value('menu_darkMode');
    }
    darkSchemeMedia?.addEventListener?.('change', () => {
        if (menu_value('menu_darkModeFollowSystem')) addStyle();
    });
    const layoutObserver = new MutationObserver(records => {
        let answerListChanged = false;
        const hideToolbar = !!menu_value('menu_hideSelectionToolbar');
        const autoFold = document.documentElement.hasAttribute('data-zb-auto-fold');
        const foldRoots = autoFold ? new Set() : null;
        const portalTargets = hideToolbar ? [] : null;
        for (const record of records) {
            const target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
            if (!target) continue;
            const inRoot = !!target.closest('#root');
            if (hideToolbar) {
                if (target === document.body) {
                    for (const node of record.addedNodes) {
                        if (node.nodeType === 1 && node.tagName === 'DIV' && node.id !== 'root') portalTargets.push(node);
                    }
                } else if (!inRoot) {
                    portalTargets.push(target);
                }
            }
            if (target.closest('style,script,.zb-answer-toggle,.zb-paid-badge,[data-zb-selection-toolbar]')) continue;
            if (record.addedNodes.length || record.removedNodes.length) {
                let onlyPaidBadge = true;
                for (const node of record.addedNodes) {
                    if (node.nodeType !== 1 || !node.matches('.zb-paid-badge')) { onlyPaidBadge = false; break; }
                }
                if (onlyPaidBadge) {
                    for (const node of record.removedNodes) {
                        if (node.nodeType !== 1 || !node.matches('.zb-paid-badge')) { onlyPaidBadge = false; break; }
                    }
                }
                if (onlyPaidBadge) continue;
            }
            if (record.addedNodes.length && !record.removedNodes.length) {
                let onlyIgnored = true;
                for (const node of record.addedNodes) {
                    if (node.nodeType !== 1 || !node.matches('style,script,.zb-answer-toggle')) { onlyIgnored = false; break; }
                }
                if (onlyIgnored) continue;
            }
            if (inRoot && target.closest('.QuestionAnswers-answers')) answerListChanged = true;
            const inner = autoFold ? target.closest('.RichContent-inner') : null;
            if (inner) invalidateAnswerFold(inner);
            if (prepareAnswerFold.observedCount) {
                for (const node of record.removedNodes) releaseAnswerFolds(node);
            }
            for (const node of record.addedNodes) {
                const element = node.nodeType === 1 ? node : node.parentElement;
                if (element && !element.matches('style,script,.zb-answer-toggle,.zb-paid-badge')) {
                    changedRoots.add(element);
                    // CSS 已限制初始高度，展开按钮在下一帧补齐，不必等待其余美化任务。
                    if (autoFold && !element.closest('.Comments-container,.CommentContent,.ContentItem-actions')) foldRoots.add(element);
                }
            }
            // 正文替换、原生展开和评论更新也可能发生在已有卡片内部。
            if (!record.addedNodes.length && target.closest('.AnswerItem,.TopstoryItem,.Comments-container,.SearchMain')) changedRoots.add(target);
            if (inner) foldRoots.add(inner);
            if (inRoot && !target.closest('.Question-mainColumn,.Topstory-mainColumn,.SearchMain,.Comments-container')) layoutDirty = true;
        }
        // 仅检查 body 下非 #root 的浮条变更，避免全页子树变更触发重排。
        if (portalTargets?.length) hideSelectionToolbar(portalTargets);
        if (foldRoots?.size) forEachWithin([...foldRoots], '.Question-mainColumn .AnswerItem', queueAnswerFold);
        // 慢请求的加载占位移除后，也要重新启用空批次补检查。
        if (answerListChanged) scheduleAnswerLoadCheck();
        if (changedRoots.size || layoutDirty) scheduleUpdate();
    });
    layoutObserver.observe(document.documentElement, {childList: true, subtree: true});
    // 仅在问题列表开启自动折叠时监听正文属性，避免全页悬停/动画高频唤醒回调。
    const foldAttributeObserver = new MutationObserver(records => {
        const foldRoots = new Set();
        for (const record of records) {
            const target = record.target;
            if (!target || target.nodeType !== 1 || target.closest('style,script,.zb-answer-toggle,.zb-paid-badge,[data-zb-selection-toolbar]')) continue;
            const inner = target.closest('.RichContent-inner');
            const rich = !inner && target.matches('.RichContent') ? target : null;
            if (!inner && !rich) continue;
            if (record.attributeName === 'tabindex' && target.getAttribute('tabindex') === '-1') continue;
            if (inner) invalidateAnswerFold(inner);
            else rich.querySelectorAll('.RichContent-inner').forEach(invalidateAnswerFold);
            foldRoots.add(target);
        }
        if (foldRoots.size) forEachWithin([...foldRoots], '.Question-mainColumn .AnswerItem', queueAnswerFold);
    });
    let foldAttrObserving = false;
    function syncFoldAttributeObserver(enabled) {
        if (enabled === foldAttrObserving) return;
        foldAttrObserving = enabled;
        if (enabled) {
            foldAttributeObserver.observe(document.documentElement, {
                subtree: true, attributes: true,
                attributeFilter: ['class', 'style', 'hidden', 'open', 'href', 'disabled', 'tabindex', 'contenteditable', 'width', 'height', 'src']
            });
        } else {
            foldAttributeObserver.disconnect();
        }
    }
    // 知乎异步挂载时可能重置主题，只同步根节点，无需重扫回答或重建样式。
    const themeObserver = new MutationObserver(() => {
        const theme = isDarkModeActive() && menu_value('menu_darkModeType') === 1 ? 'dark' : 'light';
        if (getTheme() !== theme) setTheme(theme);
    });
    themeObserver.observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
    window.addEventListener('urlchange', schedulePageUpdate);
    window.addEventListener('popstate', schedulePageUpdate);
    window.addEventListener('scroll', scheduleAnswerLoadCheck, {passive: true});
    // 到达底部后滚轮不一定再产生 scroll；只用真实的继续阅读动作补充重试预算。
    window.addEventListener('wheel', event => {
        if (event.isTrusted && event.deltaY > 0) resumeAnswerLoading();
    }, {passive: true});
    window.addEventListener('touchmove', event => {
        if (event.isTrusted) resumeAnswerLoading();
    }, {passive: true});
    window.addEventListener('keydown', event => {
        if (event.isTrusted && !event.shiftKey && ['ArrowDown', 'PageDown', 'End', ' '].includes(event.key) &&
            !event.target.closest?.('input,textarea,select,[contenteditable=true]')) resumeAnswerLoading();
    });
    document.addEventListener('visibilitychange', scheduleAnswerLoadCheck);
    // 划词工具条由初始扫描和局部 DOM 变更识别，拖选时无需每帧查询整页。
    // 用户主动点击知乎的阅读全文后保持展开，避免立即被摘要预览重新收起。
    document.addEventListener('click', event => {
        const more = event.target.closest?.('.ContentItem-more');
        const rich = more?.closest('.Question-mainColumn .RichContent.is-collapsed');
        const inner = rich?.querySelector('.RichContent-inner');
        if (inner) {
            inner.setAttribute('data-zb-expanded', '');
            inner.removeAttribute('data-zb-folded');
        }
    }, true);
    // 裁切后的正文高度不一定随图片变化，图片加载只复查所属回答。
    document.addEventListener('load', event => {
        if (event.target.tagName !== 'IMG') return;
        const answer = event.target.closest('.Question-mainColumn .AnswerItem');
        if (answer) {
            const inner = event.target.closest('.RichContent-inner');
            if (inner) invalidateAnswerFold(inner);
            queueAnswerFold(answer);
        }
    }, true);
    function scheduleUpdate() {
        if (updateTimer) return;
        updateTimer = window.setTimeout(() => {
            updateTimer = 0;
            const roots = [...changedRoots];
            const refreshPage = pageDirty, refreshLayout = layoutDirty;
            changedRoots.clear();
            pageDirty = layoutDirty = false;
            if (refreshPage) {
                addStyle();
                return;
            }
            if (refreshLayout) updateLeanLayout();
            // 同批次父子节点只处理一次，避免重复遍历嵌套子树。
            const rootSet = new Set(roots);
            const scopes = [];
            for (const root of roots) {
                if (!root.isConnected) continue;
                let covered = false;
                for (let parent = root.parentElement; parent; parent = parent.parentElement) {
                    if (rootSet.has(parent)) { covered = true; break; }
                }
                if (!covered) scopes.push(root);
            }
            if (scopes.length) updateContent(scopes);
        }, 120);
    }
    function schedulePageUpdate() {
        window.clearTimeout(answerLoadTimer);
        answerLoadTimer = answerLoadAttempts = 0;
        pageDirty = true;
        scheduleUpdate();
    }
    addStyle();
    document.addEventListener('DOMContentLoaded', () => {
        updateLeanLayout();
        updateContent(document);
    }, {once: true});
    // 向下翻时自动隐藏顶栏
    if (menu_value('menu_hideTitle')) hideTitle();

    // 注册脚本菜单（统一收口到分组设置面板 + 高频暗黑快捷开关）
    function registerMenuCommand() {
        if (menu_ID.length){
            for (const id of menu_ID.filter(id => id != null)) GM_unregisterMenuCommand(id);
        }
        menu_ID = [];
        for (let i=0;i<menu_ALL.length;i++){
            menu_ALL[i][3] = GM_getValue(menu_ALL[i][0]);
            if (menu_ALL[i][0] === 'menu_darkModeType' && (menu_ALL[i][3] < 1 || menu_ALL[i][3] > 4)) {
                menu_ALL[i][3] = 1;
                GM_setValue('menu_darkModeType', 1);
            }
        }
        menu_ID.push(GM_registerMenuCommand('⚙️ 知乎美化设置', openSettingsDialog));
        const darkActive = isDarkModeActive();
        const darkLabel = menu_value('menu_darkModeFollowSystem')
            ? `${darkActive ? '🌙' : '☀️'} 暗黑模式（跟随系统）`
            : `${darkActive ? '🌙' : '☀️'} 暗黑模式：${darkActive ? '已开启' : '已关闭'}`;
        menu_ID.push(GM_registerMenuCommand(darkLabel, () => {
            if (menu_value('menu_darkModeFollowSystem')) GM_setValue('menu_darkModeFollowSystem', false);
            GM_setValue('menu_darkMode', !darkActive);
            registerMenuCommand();
            addStyle();
        }));
    }

    // 返回菜单值
    function menu_value(menuName) {
        for (let menu of menu_ALL) {
            if (menu[0] == menuName) {
                return menu[3]
            }
        }
    }

    // 统一分组设置面板
    function openSettingsDialog() {
        const existing = document.querySelector('dialog.zhihuE_SettingRoot');
        if (existing) { existing.querySelector('.zhihuE_SettingClose').focus(); return; }
        const previousFocus = document.activeElement;
        const style = document.createElement('style');
        style.className = 'zhihuE_SettingStyle';
        style.textContent = `
.zhihuE_SettingRoot {--zb-setting-bg:#fff;--zb-setting-text:#283747;--zb-setting-muted:#526476;--zb-setting-line:#d4dce5;--zb-setting-input:#f4f7fa;color-scheme:light;box-sizing:border-box;width:520px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 32px);margin:auto;padding:0;overflow:auto;border:1px solid var(--zb-setting-line);border-radius:16px;background:var(--zb-setting-bg);color:var(--zb-setting-text);box-shadow:0 16px 48px rgba(0,0,0,.24);font:14px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;}
.zhihuE_SettingRoot::backdrop {background:rgba(13,19,27,.65);}
.zhihuE_SettingHeader {position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 22px 12px;background:var(--zb-setting-bg);border-bottom:1px solid var(--zb-setting-line);}
.zhihuE_SettingHeader h2 {margin:0;font-size:18px;font-weight:650;color:inherit;}
.zhihuE_SettingClose {display:grid;place-items:center;flex:none;width:36px;height:36px;padding:0;border:0;border-radius:9px;background:transparent;color:var(--zb-setting-muted);cursor:pointer;}
.zhihuE_SettingClose:hover {background:var(--zb-setting-input);color:var(--zb-setting-text);}
.zhihuE_SettingMain {padding:14px 22px 22px;}
.zhihuE_SettingMain > p {margin:0 0 14px;color:var(--zb-setting-muted);font-size:13px;}
.zhihuE_SettingSection {margin-top:16px;padding-top:16px;border-top:1px solid var(--zb-setting-line);}
.zhihuE_SettingSection:first-of-type {margin-top:0;padding-top:0;border-top:0;}
.zhihuE_SettingSection h3 {margin:0 0 10px;font-size:13px;font-weight:650;color:var(--zb-setting-muted);letter-spacing:.3px;}
.zhihuE_SettingGrid {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 12px;}
.zhihuE_SettingOption {display:flex;align-items:center;gap:10px;min-height:36px;padding:2px 0;cursor:pointer;}
.zhihuE_SettingOption input {flex:none;width:16px;height:16px;margin:0;accent-color:#2f6feb;cursor:pointer;}
.zhihuE_SettingOption:has(input:disabled) {opacity:.5;cursor:not-allowed;}
.zhihuE_SettingRow {display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;padding-top:12px;border-top:1px dashed var(--zb-setting-line);}
.zhihuE_SettingRow small {display:block;margin-top:2px;color:var(--zb-setting-muted);font-size:12px;}
.zhihuE_SettingRow input, .zhihuE_SettingRow select {box-sizing:border-box;min-width:132px;max-width:100%;min-height:36px;padding:5px 10px;border:1px solid var(--zb-setting-line);border-radius:8px;background:var(--zb-setting-input);color:var(--zb-setting-text);font:inherit;font-variant-numeric:tabular-nums;}
.zhihuE_SettingPresets {display:flex;flex-wrap:wrap;gap:8px;flex:1 0 100%;margin-top:2px;}
.zhihuE_SettingPreset {padding:5px 11px;border:1px solid var(--zb-setting-line);border-radius:8px;background:var(--zb-setting-input);color:var(--zb-setting-muted);font:12px/1.4 inherit;cursor:pointer;}
.zhihuE_SettingPreset:hover {color:var(--zb-setting-text);border-color:#5898ff;}
.zhihuE_SettingPreset[aria-pressed="true"] {background:#2f6feb;border-color:#2f6feb;color:#fff;}
.zhihuE_SettingRoot :is(button,input,select):focus-visible {outline:2px solid #5898ff;outline-offset:3px;}
[data-theme=dark] .zhihuE_SettingRoot {--zb-setting-bg:#2d333b;--zb-setting-text:#c6d0dc;--zb-setting-muted:#9baabd;--zb-setting-line:#46515f;--zb-setting-input:#252c34;color-scheme:dark;}
@media(max-width:480px) {.zhihuE_SettingHeader {padding:14px 18px 10px;}.zhihuE_SettingMain {padding:12px 18px 18px;}.zhihuE_SettingGrid {grid-template-columns:1fr;}.zhihuE_SettingOption {min-height:40px;}}
`;
        document.head.append(style);
        const checkboxHtml = (key, label, disabled = false) =>
            `<label class="zhihuE_SettingOption"><input type="checkbox" value="${key}" ${GM_getValue(key) ? 'checked' : ''} ${disabled ? 'disabled' : ''}><span>${label}</span></label>`;
        const followSystem = !!GM_getValue('menu_darkModeFollowSystem');
        const currentWidth = String(GM_getValue('menu_widescreenDisplayWidth'));
        const currentFontSize = String(GM_getValue('menu_widescreenDisplayQuestionFontSize') || 'auto');
        const currentDarkType = Number(GM_getValue('menu_darkModeType')) || 1;
        const dialog = document.createElement('dialog');
        dialog.className = 'zhihuE_SettingRoot';
        dialog.setAttribute('aria-labelledby', 'zb-setting-title');
        dialog.setAttribute('aria-describedby', 'zb-setting-description');
        dialog.innerHTML = `<div class="zhihuE_SettingHeader"><h2 id="zb-setting-title">知乎美化设置</h2><button type="button" class="zhihuE_SettingClose" aria-label="关闭设置" autofocus><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div><div class="zhihuE_SettingMain"><p id="zb-setting-description">所有修改立即生效并自动保存。</p>
            <section class="zhihuE_SettingSection"><h3>宽屏与排版</h3>
                <div class="zhihuE_SettingGrid">
                    ${checkboxHtml('menu_widescreenDisplayIndex', '首页宽屏')}
                    ${checkboxHtml('menu_widescreenDisplayQuestion', '问题页宽屏')}
                    ${checkboxHtml('menu_widescreenDisplaySearch', '搜索页 / 话题页')}
                    ${checkboxHtml('menu_widescreenDisplayCollection', '收藏页宽屏')}
                    ${checkboxHtml('menu_widescreenDisplayPost', '文章页（专栏）')}
                    ${checkboxHtml('menu_widescreenDisplayPeople', '用户主页宽屏')}
                </div>
                <div class="zhihuE_SettingRow"><label for="zb-setting-width-input"><span>宽屏最大宽度<small id="zb-setting-width-help">640–2400 px，随窗口自动缩小</small></span></label><input id="zb-setting-width-input" name="menu_widescreenDisplayWidth" type="number" min="640" max="2400" step="1" inputmode="numeric" aria-describedby="zb-setting-width-help" value="${currentWidth}"><div class="zhihuE_SettingPresets" role="group" aria-label="宽屏快捷宽度">${[['1080', '舒适 1080'], ['1280', '标准 1280'], ['1440', '宽屏 1440']].map(([val, label]) => `<button type="button" class="zhihuE_SettingPreset" data-width="${val}" aria-pressed="${currentWidth === val}">${label}</button>`).join('')}</div></div>
                <label class="zhihuE_SettingRow"><span>问题页正文字号<small id="zb-setting-fontsize-help">默认与主页一致，可按习惯放大</small></span><select name="menu_widescreenDisplayQuestionFontSize" aria-describedby="zb-setting-fontsize-help">${[['auto', '跟随主页'], ['16px', '16 px'], ['17px', '17 px']].map(([val, label]) => `<option value="${val}" ${currentFontSize === val ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
            </section>
            <section class="zhihuE_SettingSection"><h3>外观与暗黑</h3>
                <div class="zhihuE_SettingGrid">
                    ${checkboxHtml('menu_darkMode', '暗黑模式', followSystem)}
                    ${checkboxHtml('menu_darkModeFollowSystem', '暗黑跟随系统')}
                    ${checkboxHtml('menu_hideTitle', '向下翻自动隐藏顶栏')}
                    ${checkboxHtml('menu_showLeftNav', '显示左侧导航')}
                </div>
                <label class="zhihuE_SettingRow"><span>暗黑模式方案<small>方案 1 为定制深灰主题，其余为滤镜方案</small></span><select name="menu_darkModeType">${[[1, '方案 1 · 柔和深灰'], [2, '方案 2 · 反色模式'], [3, '方案 3 · 降低亮度'], [4, '方案 4 · 护眼暖暗']].map(([val, label]) => `<option value="${val}" ${currentDarkType === val ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
            </section>
            <section class="zhihuE_SettingSection"><h3>净化与阅读</h3>
                <div class="zhihuE_SettingGrid">
                    ${checkboxHtml('menu_hideArticles', '屏蔽首页文章')}
                    ${checkboxHtml('menu_markPaidAnswers', '标记盐选和付费回答')}
                    ${checkboxHtml('menu_autoFoldAnswers', '列表自动折叠长回答')}
                    ${checkboxHtml('menu_picHeight', '限制图片最大高度')}
                    ${checkboxHtml('menu_postimg', '隐藏文章开头大图')}
                    ${checkboxHtml('menu_hideReward', '隐藏回答底部送礼物')}
                    ${checkboxHtml('menu_hideSelectionToolbar', '隐藏划词浮条')}
                </div>
            </section>
        </div>`;
        document.body.append(dialog);
        const close = () => dialog.close();
        dialog.querySelector('.zhihuE_SettingClose').addEventListener('click', close);
        dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
        dialog.addEventListener('click', event => {
            if (event.target !== dialog) return;
            const rect = dialog.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
        });
        dialog.addEventListener('close', () => {
            dialog.remove(); style.remove();
            if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
        }, {once:true});
        const darkToggle = dialog.querySelector('input[value="menu_darkMode"]');
        dialog.querySelectorAll('input[type=checkbox]').forEach(input => {
            input.addEventListener('change', () => {
                GM_setValue(input.value, input.checked);
                if (input.value === 'menu_darkModeFollowSystem' && darkToggle) darkToggle.disabled = input.checked;
                registerMenuCommand();
                addStyle();
                if (input.value === 'menu_hideTitle') {
                    if (input.checked) hideTitle();
                    else document.documentElement.removeAttribute('data-zb-header-hidden');
                }
            });
        });
        const widthInput = dialog.querySelector('input[type=number]');
        const syncWidthPresets = value => {
            dialog.querySelectorAll('.zhihuE_SettingPreset').forEach(btn => {
                btn.setAttribute('aria-pressed', String(btn.dataset.width === String(value)));
            });
        };
        widthInput?.addEventListener('change', event => {
            const input = event.currentTarget;
            const width = Math.round(Math.min(2400, Math.max(640, Number(input.value) || 1440)));
            input.value = String(width);
            syncWidthPresets(width);
            GM_setValue(input.name, input.value);registerMenuCommand();addStyle();
        });
        dialog.querySelectorAll('.zhihuE_SettingPreset').forEach(btn => {
            btn.addEventListener('click', () => {
                if (!widthInput) return;
                widthInput.value = btn.dataset.width;
                syncWidthPresets(btn.dataset.width);
                GM_setValue(widthInput.name, widthInput.value);registerMenuCommand();addStyle();
            });
        });
        dialog.querySelector('select[name="menu_widescreenDisplayQuestionFontSize"]')?.addEventListener('change', event => {
            const select = event.currentTarget;
            const size = ['auto', '16px', '17px'].includes(select.value) ? select.value : 'auto';
            select.value = size;
            GM_setValue(select.name, size);registerMenuCommand();addStyle();
        });
        dialog.querySelector('select[name="menu_darkModeType"]')?.addEventListener('change', event => {
            const select = event.currentTarget;
            const type = Math.min(4, Math.max(1, Number(select.value) || 1));
            select.value = String(type);
            GM_setValue(select.name, type);registerMenuCommand();addStyle();
        });
        dialog.showModal();
    }


    // 添加样式
    function addStyle() {
        // 主题、宽度、路由和设置变化可能改变正文布局，即使外层尺寸相同也需复查。
        syncAnswerFoldAccess.cache = new WeakMap();
        const width = Number(GM_getValue('menu_widescreenDisplayWidth'));
        if (!Number.isFinite(width) || width < 640 || width > 2400) GM_setValue('menu_widescreenDisplayWidth', '1440');
        const questionFontSize = GM_getValue('menu_widescreenDisplayQuestionFontSize');
        if (!['auto', '16px', '17px'].includes(questionFontSize)) GM_setValue('menu_widescreenDisplayQuestionFontSize', 'auto');
        updateLeanLayout();
        updateContent(document);
        let style = `/* 屏蔽登录提示（问题页中间的元素） */
.Question-mainColumnLogin {display: none !important;}
/* 屏蔽回答页/首页广告 */
.Pc-card.Card, .Pc-Business-Card-PcTopFeedBanner {display: none !important;}
/* 屏蔽文章页推荐文章 */
.Recommendations-Main {display: none !important;}
/* 解除盐选内容选中复制限制 */
div[class*="ManuscriptIntro-root-"] {user-select: auto !important;}
`,
            style_index = `/* 屏蔽首页广告 */
.TopstoryItem--advertCard {display: none !important;}
/* 屏蔽首页活动广告 */
/* 只匹配广告标记，避免把新版首页内容容器误隐藏。 */
.Topstory .Topstory-advertCard, .Topstory .Pc-feedAd-container {display: none !important;}
html[data-theme="light"] header.AppHeader {background-color: #ffffff !important; -webkit-box-shadow: 0 1px 3px rgba(18,18,18,.1) !important; box-shadow: 0 1px 3px rgba(18,18,18,.1) !important;}
html[data-theme="light"] header.AppHeader a[aria-label="知乎"] svg {filter: invert(57%) sepia(71%) saturate(949%) hue-rotate(190deg) brightness(86%) contrast(188%) !important;}
html[data-theme="light"] .AppHeader-TabsLink {color: #8590a6 !important; font-weight: normal !important;}
html[data-theme="light"] .AppHeader-userInfo Button svg, .SearchBar-searchButton svg {color: inherit !important;}
html[data-theme="light"] .AppHeader-userInfo button>div {color: #8590a6 !important;}
html[data-theme="light"] .Input-wrapper.Input-wrapper--grey {background: #f6f6f6 !important;}
html[data-theme="light"] .SearchBar input {color: #121212 !important;}
html[data-theme="light"] .SearchBar input::placeholder, html[data-theme="light"] .SearchBar input::-webkit-input-placeholder {color: #919baf !important;}
html[data-theme="light"] .Button--primary.Button--blue {color: #fff !important;background-color: #06f !important;}
/* 右上角 通知/私信 红点颜色 */
html[data-theme=light] .AppHeader-notifications:not([aria-label=通知])>div:first-of-type, html[data-theme=light] .AppHeader-messages:not([aria-label=私信])>div:first-of-type {color: #ffffff !important;border: 2px solid #ffffff !important;}

            `,
            style_widescreenDisplayIndex = `/* 宽屏显示 - 首页（新版由 leanStyles 接管，此处仅保留非 lean 回退） */
.Topstory-mainColumn {width: 100% !important; min-width: 0 !important; box-sizing: border-box; flex: 1 1 auto !important;}
.Topstory-container > [data-zb-sidebar], .Topstory-sideBar, .Topstory [data-za-detail-view-path-module="RightSideBar"] {display: none !important;}
html:not([data-zb-lean]) .Topstory-container {width: min(var(--zb-width), 97vw);}
`,
            style_widescreenDisplayQuestion = `/* 宽屏显示 - 问题页（新版由 leanStyles 接管，此处仅保留通用及非 lean 回退） */
.QuestionWaiting-mainColumn {width: inherit !important; margin-right: 0 !important;}
.Question-mainColumn+div,[data-za-detail-view-path-module="RightSideBar"], .Question-sideColumn, .GlobalSideBar {display: none !important;}
html:not([data-zb-lean]) .Question-mainColumn, html:not([data-zb-lean]) .ListShortcut {width: min(var(--zb-width), 98.5vw); margin: auto !important;}
.AuthorInfo {max-width: 100% !important;}
`,
            style_widescreenDisplaySearch = `/* 宽屏显示 - 搜索页/话题页（非 lean 回退） */
html:not([data-zb-lean]) .SearchMain, html:not([data-zb-lean]) .App-main>[data-za-detail-view-path-module=TopicItem]>div:first-child {width: inherit !important;}
html:not([data-zb-lean]) .SearchMain+div {display: none !important;}
html:not([data-zb-lean]) .Search-container, html:not([data-zb-lean]) .App-main>[data-za-detail-view-path-module=TopicItem] {width: min(var(--zb-width), 97.5vw);}
`,
            style_widescreenDisplayCollection = `/* 宽屏显示 - 收藏页 */
.CollectionsDetailPage-mainColumn {width: inherit !important;}
.CollectionsDetailPage-mainColumn+div {display: none !important;}
.CollectionsDetailPage {width: min(var(--zb-width), 98.5vw);}
`,
            style_widescreenDisplayPost = `/* 宽屏显示 - 文章页（专栏） */
.Post-content {min-width: 0 !important;}
.Post-Row-Content-right {display: none !important;}
.Post-NormalMain .Post-Header,
.Post-NormalMain > div,
.Post-NormalSub > div,
.Post-Row-Content,
.Post-Row-Content-left,
.Post-RichTextContainer,
.Post-Main .RichContent-actions {width: min(var(--zb-width), calc(100vw - 48px)) !important; max-width: min(var(--zb-width), calc(100vw - 48px)) !important; min-width: 0 !important; margin-inline: auto !important; box-sizing: border-box;}
.Post-RichTextContainer .RichText {max-width: none !important;}
.Post-Row-Content-left .Post-Header,
.Post-Row-Content-left .Post-RichTextContainer,
.Post-Row-Content-left .RichContent-actions {width: 100% !important; max-width: 100% !important;}
`,
            style_widescreenDisplayPeople = `/* 宽屏显示 - 用户主页 */
.Profile-mainColumn {width: inherit !important;}
.Profile-mainColumn+div,[data-za-module="RightSideBar"],.Profile-sideColumn {display: none !important;}
.Profile-main, #ProfileHeader {width: min(var(--zb-width), 98.5vw) !important;}
`,
            style_2 = `/* 隐藏在各列表中查看文章时开头显示的大图，不影响文章、专栏页面 */
.RichContent img.ArticleItem-image {display: none !important;}
`,
//            style_3 = `/* 向下翻时自动隐藏顶栏*/
//header.is-hidden {display: none;}
//`,
            style_4 = `/* 调整图片最大高度 */
.ztext .content_image, .ztext .origin_image, .GifPlayer img {max-height: 500px !important;width: auto !important;}
`,
            style_darkMode_1 = `/* 暗黑模式（方案 1） */
/* 首页工具条宽度 */
html[data-theme=dark] .Card.TopstoryItem.TopstoryItem-isRecommend .ContentItem-actions, html[data-theme=dark] .Card.TopstoryItem.TopstoryItem-isFollow .ContentItem-actions {margin: 0 -16px -10px;}
/* 右上角 通知/私信 红点颜色 */
html[data-theme=dark] .AppHeader-notifications:not([aria-label=通知])>div:first-of-type, html[data-theme=dark] .AppHeader-messages:not([aria-label=私信])>div:first-of-type {color: #ffffff !important;border: 2px solid #2d333b !important;}
/* 文字颜色 */
html[data-theme=dark] body, html[data-theme=dark] .ContentItem-title, html[data-theme=dark] .QuestionHeader-title, html[data-theme=dark] .Tabs-link, html[data-theme=dark] .CreatorEntrance-title, html[data-theme=dark] .Search-container, html[data-theme=dark] .HotItem-excerpt, html[data-theme=dark] .PushNotifications-item, html[data-theme=dark] .Notifications-Main>header h1, html[data-theme=dark] .Notifications-Section-header h2, html[data-theme=dark] .NotificationList-Item-content, html[data-theme=dark] .Reward, html[data-theme=dark] .ChatSideBar-Search-Input input, html[data-theme=dark] input.Input, html[data-theme=dark] .LinkCard-title, html[data-theme=dark] .MCNLinkCard-title, html[data-theme=dark] .ZVideoLinkCard-title, html[data-theme=dark] .TipjarDialog-customButton, html[data-theme=dark] .Question-mainColumn .Card:not(.AnswersNavWrapper) a[data-za-detail-view-id] > div:last-child, html[data-theme=dark] .TextArea {color: #adbac7 !important;}
html[data-theme=dark] .LinkCard-meta, html[data-theme=dark] .MCNLinkCard-source {color: #5a6f83 !important;}
/* 热榜标题 */
html[data-theme=dark] .HotItem-title {color: #c4cfda !important;}
/* 首页信息流标题 */
html[data-theme=dark] .ContentItem-title a:hover, html[data-theme=dark] .RichContent.is-collapsed .RichContent-inner:hover, html[data-theme=dark] .ContentItem-more:hover, html[data-theme=dark] .QuestionRichText--expandable.QuestionRichText--collapsed:hover {color: #b3c3d6 !important;}
/* 搜索高亮红字 */
html[data-theme=dark] .Highlight em {color: #c33c39 !important;}

/* 背景颜色 - 网页 */
html[data-theme=dark] body, html[data-theme=dark] .Select-option:focus {background: #22272E !important;}
/* 背景颜色 - 问题 */
html[data-theme=dark] .AppHeader, html[data-theme=dark] .QuestionHeader, html[data-theme=dark] .QuestionHeader-footer, html[data-theme=dark] .EmoticonsFooter-item--selected, html[data-theme=dark] .Card, html[data-theme=dark] .Question-mainColumn .Card .Sticky.is-bottom, html[data-theme=dark] .ContentItem-actions, html[data-theme=dark] .MoreAnswers .List-headerText, html[data-theme=dark] .CommentsV2-withPagination, html[data-theme=dark] .Topbar, html[data-theme=dark] .CommentsV2-footer, html[data-theme=dark] .CommentEditorV2-inputWrap--active, html[data-theme=dark] .InputLike, html[data-theme=dark] .InputLike + div div, html[data-theme=dark] .Popover-content, html[data-theme=dark] .Notifications-footer, html[data-theme=dark] .Messages-footer, html[data-theme=dark] .Modal-inner, html[data-theme=dark] .Emoticons, html[data-theme=dark] .EmoticonsFooter, html[data-theme=dark] .SearchTabs, html[data-theme=dark] .Popover-arrow:after, html[data-theme=dark] .CommentEditorV2-inputWrap, html[data-theme=dark] .ProfileHeader-wrapper, html[data-theme=dark] .UserCover, html[data-theme=dark] .AnswerForm-footer, html[data-theme=dark] .Editable-toolbar, html[data-theme=dark] .AnswerForm-fullscreenContent .Editable-toolbar, html[data-theme=dark] .KfeCollection-PcCollegeCard-wrapper, html[data-theme=dark] .KfeCollection-PcCollegeCard-root, html[data-theme=dark] .HotItem, html[data-theme=dark] .HotList, html[data-theme=dark] .HotListNavEditPad, html[data-theme=dark] .QuestionWaiting-typesTopper, html[data-theme=dark] .QuestionWaiting-types, html[data-theme=dark] .PostItem, html[data-theme=dark] .ClubSideBar section, html[data-theme=dark] .SearchSubTabs, html[data-theme=dark] .Club-SearchPosts-Content, html[data-theme=dark] .Club-content, html[data-theme=dark] .ClubJoinOrCheckinButton, html[data-theme=dark] .ClubEdit, html[data-theme=dark] .CornerButton, html[data-theme=dark] .Notifications-Section-header, html[data-theme=dark] .NotificationList, .NotificationList-Item.NotificationList-Item:after, .NotificationList-DateSplit.NotificationList-DateSplit:after, html[data-theme=dark] .Chat, .ChatUserListItem:after, .ChatListGroup-SectionTitle--bottomBorder:after, html[data-theme=dark] .ActionMenu, .ChatSideBar-Search--active, html[data-theme=dark] .ChatSideBar-Search-ResultListWrap, html[data-theme=dark] .QuestionMainDivider-inner, html[data-theme=dark] .Topic-bar, html[data-theme=dark] .AnnotationTag, html[data-theme=dark] .HoverCard, html[data-theme=dark] .HoverCard-loading, html[data-theme=dark] .ExploreSpecialCard, html[data-theme=dark] .ExploreHomePage-ContentSection-moreButton a, html[data-theme=dark] .ExploreRoundtableCard, html[data-theme=dark] .ExploreCollectionCard, html[data-theme=dark] .ExploreColumnCard, html[data-theme=dark] .RichText .lazy[data-lazy-status], html[data-theme=dark] #TopstoryContent > div:first-child, html[data-theme=dark] .Topstory-newUserFollowCountPanel, html[data-theme=dark] .AnswerForm-fullscreenContent .RichText, html[data-theme=dark] .Club-Search-Content, html[data-theme=dark] .WriteIndexLayout .Sticky {background: #2D333B !important;}
html[data-theme=dark] .CommentListV2-header-divider, html[data-theme=dark] .CommentsV2-openComment-divider, html[data-theme=dark] .AnswerForm-fullscreenScroller, html[data-theme=dark] .HotListNav-item, html[data-theme=dark] .AutoInviteItem-wrapper--desktop, html[data-theme=dark] .ExploreSpecialCard-contentTag, html[data-theme=dark] .ExploreCollectionCard-contentTypeTag, html[data-theme=dark] .Reward-TipjarDialog-tagLine, html[data-theme=dark] .AnswerForm-footer.useNewEditorSetting > div, html[data-theme=dark] .AnswerForm-fullscreenContent > div:first-child, html[data-theme=dark] .Editable-toolbar button:hover, html[data-theme=dark] .AuthorInfo.AnswerAdd-info + div {background-color: #222933 !important;}
html[data-theme=dark] .CornerButton:hover {background: #3f4752 !important;} /* 右下角按钮 */

/* 背景颜色 - 引用 */
html[data-theme=dark] .ztext blockquote {color: #768390 !important;border-left: 3px solid #3b3b3b !important;}

/* 背景颜色 - 卡片 */
html[data-theme=dark] .MCNLinkCard, html[data-theme=dark] .LinkCard-content, html[data-theme=dark] .ZVideoLinkCard-info {background-color: #22272e !important;}
html[data-theme=dark] .Post-content .MCNLinkCard, html[data-theme=dark] .Post-content .LinkCard-content, html[data-theme=dark] .Post-content .ZVideoLinkCard-info {background-color: #2D333B !important;}
html[data-theme=dark] .LinkCard-backdrop {background-image: url() !important;}

/* 背景颜色 - 头像 */
html[data-theme=dark] .Avatar, html[data-theme=dark] .UserAvatar {background-color: #2d333b !important;}
html[data-theme=dark] .UserAvatar {border: 4px solid #2d333b !important;}

/* 划词提示文字和背景颜色 */
html[data-theme=dark] .css-fg13ww {color: #adbac7 !important; background-color: #363d47 !important; border-radius: 10px !important;}

/* 通知信息中点评论链接时，在弹出的评论框中 "高亮" 目标评论 */
html[data-theme=dark] .CommentItemV2[tabindex='-1'] {background-color: #343a44 !important;}

/* 搜索框 */
html[data-theme=dark] .Input-wrapper.Input-wrapper--grey, html[data-theme=dark] .ChatSideBar-Search-Input input {background: #333a44 !important;}

/* 加载动画 */
html[data-theme=dark] .PlaceHolder-bg {background: -webkit-gradient(linear,left top,right top,from(#22272e),color-stop(20%,#2d333b),color-stop(40%,#22272e),to(#22272e)) !important;background: linear-gradient(90deg,#22272e 0,#2d333b 20%,#22272e 40%,#22272e) !important;}
html[data-theme=dark] .PlaceHolder-inner {background: #22272e !important;color: #2d333b !important;}

/* 私信 */
html[data-theme=dark] .Input-wrapper {background-color: #30363f !important;}
html[data-theme=dark] .TextMessage-sender, html[data-theme="dark"] .TextMessage-sender::after {background-color: #57616f !important;}
html[data-theme=dark] .TextMessage-receiver, html[data-theme="dark"] .TextMessage-receiver::after {background-color: #1e5fbf !important;}

html[data-theme=dark] .TextMessage-sender, html[data-theme=dark] .TextMessage-receiver {color: #dcdcdc !important;}
/*html[data-theme=dark] .MessagesBox::-webkit-scrollbar {width: 0px !important;height: 0px !important;}*/
html[data-theme=dark] .ToolBar, html[data-theme=dark] .Input-wrapper, html[data-theme=dark] .ClubTopPosts, html[data-theme=dark] .ChatSideBar-Search-Input input {border: none !important;}

html[data-theme=dark] .ChatBoxModal-closeIcon {fill: #8590a6 !important;}

/* 私信网页 */
html[data-theme=dark] .ChatUserListItem .Chat-ActionMenuPopover-Button {background: -webkit-gradient(linear,left top,right top,from(rgba(18,18,18,0)),color-stop(20%,#22272e)) !important;background: linear-gradient(90deg,rgba(18,18,18,0),#22272e 20%) !important;}
html[data-theme=dark] .css-1j6tmrz {border: 2px solid #2d333b !important;}

/* 选项鼠标指向时背景颜色 */
html[data-theme=dark] .Messages-item:hover, html[data-theme=dark] .GlobalSideBar-navLink:hover, html[data-theme=dark] .Menu-item.is-active, html[data-theme=dark] .ActionMenu-item:hover, html[data-theme=dark] .ChatUserListItem--active, html[data-theme=dark] .Messages-newItem {background-color: #272c33 !important;}
/* 通知 */
html[data-theme=dark] .PushNotifications-item a {color: #8ab5e0 !important;}

/* 封面大图/文章头部大图 */
html[data-theme=dark] img.UserCover-image, html[data-theme=dark] img.TitleImage {opacity: 0.7 !important;}
/* 其他图片（悬停恢复原亮度便于查看图表和截图） */
html[data-theme=dark] img {opacity: 0.8 !important;}
html[data-theme=dark] .RichText img {transition: opacity .15s ease;}
html[data-theme=dark] .RichText img:hover {opacity: 1 !important;}
/* GIF 动图、放大图除外 */
html[data-theme=dark] .GifPlayer img, html[data-theme=dark] .ImageView-img, html[data-theme=dark]>body>img {opacity: 1 !important;}

/* 边框 */
html[data-theme=dark] .Topbar, html[data-theme=dark] .CommentsV2-footer, html[data-theme=dark] .Topstory-mainColumnCard .Card:not(.Topstory-tabCard), html[data-theme=dark] .NestComment:not(:last-child):after, html[data-theme=dark] .NestComment--rootComment:after, html[data-theme=dark] .NestComment .NestComment--child:after, html[data-theme=dark] .NestComment .NestComment--child:after, html[data-theme=dark] .CommentsV2-replyNum, html[data-theme=dark] .CommentItemV2:not(:first-child):after, html[data-theme=dark] .Tabs, html[data-theme=dark] .Popover-arrow:after, html[data-theme=dark] .SelfCollectionItem-innerContainer, html[data-theme=dark] .CollectionDetailPageItem-innerContainer {border-bottom: 1px solid #282d35 !important;}
html[data-theme=dark] .CommentEditorV2-inputWrap--active, html[data-theme=dark] .CommentEditorV2-inputWrap, html[data-theme=dark] .PostItem, html[data-theme=dark] .AnswerForm .Editable-toolbar, html[data-theme=dark] .Editable-toolbar span {border: none !important;}
html[data-theme=dark] .InputLike {border: 1px solid #424b56 !important;}
html[data-theme=dark] .Popover .InputLike {border: 1px solid #2d333b !important;}
html[data-theme=dark] .HotLanding-contentItem:not(:last-child) {border-bottom: 1px solid #424b56 !important;}
html[data-theme=dark] .HotLanding-content {border-left: 2px solid #424b56 !important;}

html[data-theme=dark] .Popover-content, html[data-theme=dark] .Popover-arrow:after {border: 1px solid #22272e !important;}

/* 滚动条 */
html[data-theme=dark] body::-webkit-scrollbar, html[data-theme="dark"] .MessagesBox::-webkit-scrollbar, html[data-theme="dark"] .Messages-list::-webkit-scrollbar, html[data-theme=dark] .PushNotifications-list::-webkit-scrollbar, html[data-theme=dark] .CommentListV2::-webkit-scrollbar, .ChatListGroup-SectionContent::-webkit-scrollbar, html[data-theme=dark] .ChatSideBar-Search-ResultListWrap::-webkit-scrollbar, html[data-theme=dark] .ChatBox textarea.Input::-webkit-scrollbar {width: 6px !important;height: 1px !important;}
html[data-theme=dark] body::-webkit-scrollbar-thumb, html[data-theme="dark"] .MessagesBox::-webkit-scrollbar-thumb, html[data-theme="dark"] .Messages-list::-webkit-scrollbar-thumb, html[data-theme=dark] .PushNotifications-list::-webkit-scrollbar-thumb, html[data-theme=dark] .CommentListV2::-webkit-scrollbar-thumb, .ChatListGroup-SectionContent::-webkit-scrollbar-thumb, html[data-theme=dark] .ChatSideBar-Search-ResultListWrap::-webkit-scrollbar-thumb, html[data-theme=dark] .ChatBox textarea.Input::-webkit-scrollbar-thumb {background: #3f4752 !important;}
html[data-theme=dark] body::-webkit-scrollbar-track {background: #22272e !important;}
html[data-theme=dark] .MessagesBox::-webkit-scrollbar-track, html[data-theme="dark"] .Messages-list::-webkit-scrollbar-track, html[data-theme=dark] .PushNotifications-list::-webkit-scrollbar-track, html[data-theme=dark] .CommentListV2::-webkit-scrollbar-track, .ChatListGroup-SectionContent::-webkit-scrollbar-track, html[data-theme=dark] .ChatSideBar-Search-ResultListWrap::-webkit-scrollbar-track, html[data-theme=dark] .ChatBox textarea.Input::-webkit-scrollbar-track {background: #2d333b !important;}

/* 滚动条 - 回答目录 */
html[data-theme=dark] .AnswerItem .RichContent-hasCatalog .RichContent-inner .Catalog.isCatalogV2::-webkit-scrollbar {width: 0 !important;}
html[data-theme=dark] .AnswerItem .RichContent-hasCatalog .RichContent-inner .Catalog.isCatalogV2 > :first-child {background: #2D333B !important;}

html {scrollbar-width: thin; scrollbar-color: #3f4752 #22272e;}
.MessagesBox, .Messages-list, .PushNotifications-list, .CommentListV2, .ChatListGroup-SectionContent, .ChatSideBar-Search-ResultListWrap {scrollbar-width: thin; scrollbar-color: #3f4752 #2D333B;}

/* 背景颜色 - 专栏/文章 */
html[data-theme=dark] .WhiteBg-body, html[data-theme=dark] .Post-content, html[data-theme=dark] .Post-Row-Content .Post-Row-Content-left {background: #22272E !important;}
html[data-theme=dark] .ColumnPageHeader, html[data-theme=dark] .BottomInfo {background: #1c2129 !important;}

/* 按钮颜色 */
.TopstoryTabs-link.is-active, html[data-theme=dark] .TopstoryTabs-link.is-active, html[data-theme=dark] .VoteButton, .Tag, html[data-theme=dark] .Tag, html[data-theme=dark] .HotListNav-item.is-active, html[data-theme=dark] .RichText a.UserLink-link {color: #3faaff !important;}
/*html[data-theme=dark] .Tabs-link.is-active:after {background: #2196F3 !important;}*/
html[data-theme=dark] .Reward-rewardBtn, html[data-theme=dark] .SearchBar-searchIcon.hasValue, html[data-theme=dark] .Chat-UnreadCount, html[data-theme=dark] .Payment-CheckedButton {color: #ffffff !important;}

/* 关闭查看回复时的高闪 */
html[data-theme=dark] .CommentItemV2--highlighted {-webkit-animation: nano !important;animation: nano !important;}

/* 赞赏 */
html[data-theme=dark] .Reward-TipjarDialog-amountList .Button--red, html[data-theme=dark] .Reward-TipjarDialog-amountList .Button--red, html[data-theme=dark] .Reward-TipjarDialog-amountInput .SimpleInput {color: #d3d3d3 !important; background-color: #353b44 !important; border: none !important;}

/* 赞同 */
html[data-theme=dark] .VoteButton.is-active {color: #d6edff !important;}

/* 创作中心 - 分析图表 */
html[data-theme=dark] .CreatorSection-body .AnalyticsChart text {fill: #adbac7 !important;}
`,
            style_darkMode_1_x = `/* 问题日志页 */
html[data-theme=dark] .zu-top {background: #2D333B !important;border: none !important;}
html[data-theme=dark] .zm-tag-editor-labels.zg-clear a {background: rgba(51,119,255,.1) !important;}
html[data-theme=dark] .zu-main {background: #2D333B !important;padding-left: 20px;padding-right: 20px;}
html[data-theme=dark] .zm-item+.zm-item {border-top: 1px solid #424b56;}
html[data-theme=dark] a {color: #D4E5F4 !important;}
html[data-theme=dark] ins, html[data-theme=dark] ins a {color: #009688 !important;}
html[data-theme=dark] del a {color: #E91E63 !important;}
html[data-theme=dark] div#zh-hovercard a {color: #353535 !important;}
            `,
            style_darkMode_2 = `/* 暗黑模式（方案 2） */
html {filter: invert(90%) !important; text-shadow: 0 0 0 !important;}
html[data-theme=light] body.ZVideo-body {background-color: #fff;}
img, .ZVideoItem-video, .ZVideo-video, .VideoAnswerPlayer-video {filter: invert(1) !important;}
.css-5ym188, body>div>div>span+div>div[style='opacity: 1;'] {background-color: rgba(255, 255, 255, 0.65) !important;}
.GifPlayer img, .GifPlayer.isPlaying video {filter: invert(1) !important;}
.GifPlayer.isPlaying img.ztext-gif.GifPlayer-gif2mp4Image, img[alt="[公式]"] {filter: none !important;}
`,
            style_darkMode_2_firefox = `/* 暗黑模式（方案 2） */
html {filter: invert(90%) !important; background-image: url(); text-shadow: 0 0 0 !important;}
html[data-theme=light] body.ZVideo-body {background-color: #fff;}
img, .ZVideoItem-video, .ZVideo-video, .VideoAnswerPlayer-video {filter: invert(1) !important;}
.GifPlayer img, .GifPlayer.isPlaying video {filter: invert(1) !important;}
.GifPlayer.isPlaying img.ztext-gif.GifPlayer-gif2mp4Image {filter: none !important;}
`,
            style_darkMode_3 = `/* 暗黑模式（方案 3） */
html {filter: brightness(70%) !important;}
`,
            style_darkMode_3_firefox = `/* 暗黑模式（方案 3） */
html {filter: brightness(70%) !important; background-image: url();}
`,
            style_darkMode_4 = `/* 暗黑模式（方案 4） */
html {filter: brightness(65%) sepia(30%) !important;}
`,
             style_darkMode_4_firefox = `/* 暗黑模式（方案 4） */
html {filter: brightness(65%) sepia(30%) !important; background-image: url();}
`
        let style_Add = document.getElementById('zhihu-beautify-style');
        if (!style_Add) {
            style_Add = document.createElement('style');
            style_Add.id = 'zhihu-beautify-style';
            (document.head || document.documentElement).appendChild(style_Add);
        }



        // 如果开启了 [暗黑模式]（或启用了跟随系统且系统为深色）
        if (isDarkModeActive()) {
            // firefox 浏览器
            if (navigator.userAgent.toLowerCase().indexOf('firefox') > -1) {
                style_darkMode_2 = style_darkMode_2_firefox
                style_darkMode_3 = style_darkMode_3_firefox
                style_darkMode_4 = style_darkMode_4_firefox
            }

            {
                // 如果暗黑模式为 1
                if (menu_value('menu_darkModeType') === 1) {
                    // 如果当前知乎主题为白天模式，那就是改为暗黑模式
                    if (getTheme() === 'light') {
                        setTheme('dark');
                    }
                    // 如果是问题日志页，则改为暗黑模式
                    if (location.pathname.indexOf('/log') > -1) {
                        document.documentElement.setAttribute('data-theme', 'dark');
                        style_darkMode_1 += style_darkMode_1_x;
                    }
                } else { // 如果是其他暗黑模式，则需要确保为白天模式
                    if (getTheme() === 'dark') {
                        setTheme('light');
                    }
                }
                switch(menu_value('menu_darkModeType')) {
                    case 1:
                        if (!(location.hostname.indexOf('zhuanlan') > -1 && (location.pathname.indexOf('/edit') > -1 || location.pathname.indexOf('/write') > -1))) style += style_darkMode_1;
                        break;
                    case 2:
                        style += style_darkMode_2;
                        break;
                    case 3:
                        style += style_darkMode_3;
                        break;
                    case 4:
                        style += style_darkMode_4;
                        break;
                }
            }
        } else {
            if (getTheme() === 'dark'){
                setTheme('light');
            }
        }

        if (location.pathname === '/' || location.pathname === '/hot' || location.pathname === '/follow') style += style_index;
        if (isDarkModeActive() && menu_value('menu_darkModeType') === 1 && (location.pathname.indexOf('/special/') > -1 || location.pathname.indexOf('/pub/') > -1)) style += style_darkMode_2 + 'video {filter: invert(1) !important;}';

        // 宽屏显示
        if (isHome() && menu_value('menu_widescreenDisplayIndex')) style += style_widescreenDisplayIndex;
        if (menu_value('menu_widescreenDisplayQuestion') && location.pathname.indexOf('/question/') > -1) style += style_widescreenDisplayQuestion;
        if (menu_value('menu_widescreenDisplaySearch') && (location.pathname === '/search' || location.pathname.indexOf('/club/') > -1 || location.pathname.indexOf('/topic/') > -1)) style += style_widescreenDisplaySearch;
        if (menu_value('menu_widescreenDisplayCollection') && location.pathname.indexOf('/collection/') > -1) style += style_widescreenDisplayCollection;
        if (menu_value('menu_widescreenDisplayPost') && location.hostname.indexOf('zhuanlan') > -1 && location.pathname.indexOf('/edit') === -1 && location.pathname.indexOf('/write') === -1) style += style_widescreenDisplayPost;
        if (menu_value('menu_widescreenDisplayPeople') && location.pathname.indexOf('/people/') > -1) style += style_widescreenDisplayPeople;

        // 调整图片最大高度
        if (menu_value('menu_picHeight')) style += style_4;
        // 隐藏文章开头大图
        if (menu_value('menu_postimg')) style += style_2;
        // 隐藏回答底部送礼物/赞赏区域
        if (menu_value('menu_hideReward')) style += '\n/* 隐藏回答底部送礼物 */\n.Reward {display: none !important;}\n';

        style += leanStyles() + searchStyles();
        if (style_Add.textContent !== style) style_Add.textContent = style;
    }

    function isHome() {
        return location.hostname === 'www.zhihu.com' && /^\/(?:hot|follow)?\/?$/.test(location.pathname);
    }

    function isWideLayout() {
        if (isHome()) return !!menu_value('menu_widescreenDisplayIndex');
        if (location.pathname.startsWith('/question/')) return !!menu_value('menu_widescreenDisplayQuestion');
        if (location.pathname === '/search' || location.pathname.startsWith('/topic/')) return !!menu_value('menu_widescreenDisplaySearch');
        if (location.hostname === 'zhuanlan.zhihu.com' && /^\/p\/\d+/.test(location.pathname)) return !!menu_value('menu_widescreenDisplayPost');
        return false;
    }

    // 包含子树本身和所属卡片，兼容先创建空壳、随后填充正文的异步渲染。
    function forEachWithin(scope, selector, callback) {
        const matches = new Set();
        for (const root of Array.isArray(scope) ? scope : [scope]) {
            root.querySelectorAll(selector).forEach(el => matches.add(el));
            if (root.nodeType === 1) {
                const owner = root.closest(selector);
                if (owner) matches.add(owner);
            }
        }
        matches.forEach(callback);
    }

    function updateContent(scope) {
        const scopes = Array.isArray(scope) ? scope : [scope];
        // 评论和操作栏更新不影响回答正文，避免把每次评论插入提升为全文处理。
        const cards = scopes.filter(root => !root.closest?.('.Comments-container,.CommentContent,.ContentItem-actions'));
        prepareSearchCards(cards);
        hideSelectionToolbar(scope);
        if (cards.length) {
            preparePaidAnswerLabels(cards);
            prepareAnswerCards(cards);
        }
        prepareComments(scope);
        scheduleAnswerLoadCheck();
        forEachWithin(cards, '.TopstoryItem', card => {
            const title = card.querySelector('.ContentItem-title a[href]');
            let article = !!card.querySelector('.ContentItem.ArticleItem');
            if (title) {
                const url = new URL(title.href, location.href);
                article ||= url.hostname === 'zhuanlan.zhihu.com' && /^\/p\//.test(url.pathname);
            }
            card.toggleAttribute('data-zb-article', article);
        });
        forEachWithin(cards, '.AnswerItem > div[tabindex="0"]', el => {
            if (el.textContent.includes('更多评论') && el.querySelector('a[href*="/people/"]')) el.setAttribute('data-zb-hot-comment', '');
        });
    }

    function resumeAnswerLoading() {
        if (!/^\/question\/\d+(?:\/answers\/updated)?\/?$/.test(location.pathname)) return;
        answerLoadAttempts = 0;
        scheduleAnswerLoadCheck();
    }

    function getIdleAnswerLoader() {
        if (document.hidden || !/^\/question\/\d+(?:\/answers\/updated)?\/?$/.test(location.pathname)) return null;
        const list = document.querySelector('.QuestionAnswers-answers [role="list"]');
        const loader = list?.lastElementChild;
        // 原生加载中和“没有更多内容”节点都不触发补检查。
        if (!loader?.matches('div[role="listitem"]') || loader.childElementCount || loader.textContent.trim()) return null;
        const rect = loader.getBoundingClientRect();
        return rect.width && rect.top >= 0 && rect.top <= window.innerHeight + 120 ? loader : null;
    }

    function scheduleAnswerLoadCheck() {
        if (answerLoadTimer || answerLoadAttempts >= 4 || !getIdleAnswerLoader()) return;
        const route = location.pathname;
        answerLoadTimer = window.setTimeout(() => {
            answerLoadTimer = 0;
            if (location.pathname !== route || !getIdleAnswerLoader()) return;
            answerLoadAttempts++;
            // 连续空批次不会移动页面，滚到底后也不会再产生 scroll。
            // 通知知乎现有的滚动加载器再检查一次；请求地址、排序和列表节点均交给原站。
            window.dispatchEvent(new Event('scroll'));
            // 最多补四次；后续由用户下拉重新启用，避免长时间自动请求。
            scheduleAnswerLoadCheck();
        }, 1400);
    }

    function preparePaidAnswerLabels(scope) {
        const enabled = !!menu_value('menu_markPaidAnswers');
        if (!enabled && !preparePaidAnswerLabels.hadBadges) return;
        preparePaidAnswerLabels.cache ||= new WeakMap();
        forEachWithin(scope, '.AnswerItem', answer => {
            if (!enabled) {
                answer.querySelectorAll('.zb-paid-badge').forEach(el => {
                    if (el.closest('.AnswerItem') === answer) el.remove();
                });
                preparePaidAnswerLabels.cache.delete(answer);
                return;
            }
            const cached = preparePaidAnswerLabels.cache.get(answer);
            const childCount = answer.childElementCount;
            let type;
            if (cached && (cached.type || cached.childCount === childCount)) {
                type = cached.type;
            } else {
                type = getPaidAnswerType(answer);
                if (type || answer.querySelector('.RichContent-inner')) {
                    preparePaidAnswerLabels.cache.set(answer, {type, childCount});
                }
            }
            const badges = [...answer.querySelectorAll('.zb-paid-badge')].filter(el => el.closest('.AnswerItem') === answer);
            let badge = badges.shift();
            badges.forEach(el => el.remove());
            if (!type) { badge?.remove(); return; }
            preparePaidAnswerLabels.hadBadges = true;
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'zb-paid-badge';
            }
            if (badge.dataset.type !== type) {
                badge.dataset.type = type;
                badge.textContent = type === 'salt' ? '盐选' : '付费';
                badge.title = type === 'salt' ? '盐选内容' : '来自付费专栏';
            }
            // 信息流和搜索页放在回答标题旁；回答详情/列表放在作者旁，避免给整个问题误贴标签。
            const host = [...answer.querySelectorAll('.ContentItem-title,.AuthorInfo-head')]
                .filter(el => el.closest('.AnswerItem') === answer)
                .sort((a, b) => Number(b.matches('.ContentItem-title')) - Number(a.matches('.ContentItem-title')))[0];
            if (host) {
                if (badge.parentElement !== host) host.appendChild(badge);
            } else if (badge.parentElement !== answer) answer.prepend(badge);
        });
        if (!enabled) preparePaidAnswerLabels.hadBadges = false;
    }

    function getPaidAnswerType(answer) {
        // 只认回答自己的盐选组件或付费专栏标签，正文提及和评论区推荐不作为依据。
        const markers = answer.querySelectorAll('[class*="KfeCollection-IntroCard"],.KfeCollection-PaidAnswerFooter,[class*="ManuscriptIntro-root-"]');
        if ([...markers].some(marker => marker.closest('.AnswerItem') === answer &&
            !marker.closest('.Comments-container,blockquote'))) return 'salt';
        return hasPaidColumnLabel(answer) ? 'paid' : '';
    }

    function hasPaidColumnLabel(answer) {
        // 只遍历回答头部等元信息；整棵跳过正文、评论和作者简介，避免长回答重复扫描。
        const walker = document.createTreeWalker(answer, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                if (node.nodeType === 1) {
                    return node.matches('.AnswerItem,.RichContent,.RichText,.Comments-container,.CommentContent,.AuthorInfo,.ContentItem-title,.ContentItem-actions,.zb-paid-badge,blockquote,pre,code')
                        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
                }
                const text = node.nodeValue.replace(/\s/g, '');
                return /^来自付费专栏(?:[·•・:：]|$)/.test(text)
                    ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
            }
        });
        return !!walker.nextNode();
    }

    // 用语义节点识别布局，不依赖每次构建都可能改变的 css-* 类名。
    function updateLeanLayout() {
        const root = document.documentElement;
        // 先读取 header 的计算样式并缓存，避免在批量写 DOM 后触发强制同步重排。
        const header = document.querySelector('header.LeanAppHeaderBar, header.AppHeader');
        if (header !== updateLeanLayout.lastHeader) {
            updateLeanLayout.lastHeader = header;
            updateLeanLayout.headerHost = header
                ? (header.parentElement && getComputedStyle(header.parentElement).position === 'fixed' ? header.parentElement : header)
                : null;
        }
        prepareSearchLayout();
        const heading = document.querySelector('.QuestionPage .QuestionHeader-content:not(.isLogin) .QuestionHeader-title') ||
            [...document.querySelectorAll('.QuestionPage .QuestionHeader-title, .QuestionPage h1')]
                .find(el => !el.closest('.QuestionHeader-content.isLogin'));
        if (heading) {
            const panel = heading.closest('.QuestionHeader-main') || heading.parentElement;
            panel.setAttribute('data-zb-question-heading', '');
            const questionContent = panel.closest('.QuestionHeader-content');
            questionContent?.setAttribute('data-zb-question-content', '');
            questionContent?.closest('.QuestionHeader')?.setAttribute('data-zb-question-header', '');
            questionContent?.querySelector('.QuestionHeader-side')?.setAttribute('data-zb-question-stats', '');
            const tags = panel.querySelector('.TopicLink')?.closest('.Tag')?.parentElement;
            if (tags) tags.setAttribute('data-zb-question-tags', '');
            const operations = document.querySelector('.QuestionHeader-footer .QuestionHeader-footer-main');
            if (operations) {
                operations.setAttribute('data-zb-question-operations', '');
                const secondary = operations.querySelector('.QuestionHeaderActions');
                if (secondary && secondary !== operations) {
                    secondary.setAttribute('data-zb-question-secondary', '');
                }
            }
        }
        const headerHost = updateLeanLayout.headerHost;
        document.querySelectorAll('[data-zb-header-host]').forEach(el => {
            if (el !== headerHost) el.removeAttribute('data-zb-header-host');
        });
        if (headerHost && !headerHost.hasAttribute('data-zb-header-host')) {
            headerHost.setAttribute('data-zb-header-host', '');
        }
        // 首屏 DOM 尚未解析完成时，按主站路由预先启用 data-zb-lean，避免首屏先窄后宽的闪烁。
        const leanReady = !!header || (document.readyState === 'loading' && location.hostname === 'www.zhihu.com' && !location.pathname.includes('/log'));
        root.toggleAttribute('data-zb-lean', leanReady);
        root.toggleAttribute('data-zb-hide-left', !menu_value('menu_showLeftNav'));
        root.toggleAttribute('data-zb-hide-articles', isHome() && !!menu_value('menu_hideArticles'));
        document.querySelectorAll('aside').forEach(el => {
            if (!el.hasAttribute('data-zb-leftnav') && [...el.querySelectorAll('nav a')].some(a => new URL(a.href, location.href).pathname === '/')) {
                el.setAttribute('data-zb-leftnav', '');
            }
        });
        root.toggleAttribute('data-zb-home-wide', isHome() && !!menu_value('menu_widescreenDisplayIndex'));
        root.toggleAttribute('data-zb-wide-layout', isWideLayout());
        root.toggleAttribute('data-zb-question', location.pathname.startsWith('/question/'));
        const autoFold = !!menu_value('menu_autoFoldAnswers') &&
            /^\/question\/\d+(?:\/answers\/updated)?\/?$/.test(location.pathname);
        root.toggleAttribute('data-zb-auto-fold', autoFold);
        syncFoldAttributeObserver(autoFold);
        root.toggleAttribute('data-zb-topic', location.pathname.startsWith('/topic/'));
        const nextWidth = `${GM_getValue('menu_widescreenDisplayWidth')}px`;
        if (root.style.getPropertyValue('--zb-width') !== nextWidth) root.style.setProperty('--zb-width', nextWidth);
        document.querySelectorAll('.Topstory-container').forEach(container => {
            [...container.children].forEach(el => {
                // 新版侧栏是主列的直接兄弟，并包含明确的创作者/广告侧栏节点。
                if (!el.matches('.Topstory-mainColumn') && el.querySelector('.GlobalSideBar-creator, .CreatorEntrance, [data-za-detail-view-path-module="RightSideBar"]')) {
                    el.setAttribute('data-zb-sidebar', '');
                }
            });
        });
        if (!isWideLayout() || !root.hasAttribute('data-zb-lean')) return;
        const main = document.querySelector('main.App-main');
        if (!main) return;
        // 新版问题页可能没有左侧导航，主内容外层仍然会保留默认的 1020px 宽度。
        // 先标记真实内容链，再按页面类型处理侧栏，避免全屏状态被旧容器截断。
        main.parentElement?.setAttribute('data-zb-main-wrap', '');
        const content = main.querySelector('.Topstory, .QuestionPage, [data-za-detail-view-path-module="TopicItem"], .Search-container');
        for (let el = content?.parentElement; el && el !== main; el = el.parentElement) {
            el.setAttribute('data-zb-main-wrap', '');
        }
        const questionColumn = main.querySelector('.Question-mainColumn');
        for (let el = questionColumn?.parentElement; el && el !== main; el = el.parentElement) {
            if (el.matches('.QuestionPage')) break;
            el.setAttribute('data-zb-question-wrap', '');
        }
        const row = main?.parentElement?.parentElement;
        const shell = row?.parentElement;
        // 只有确认这是带左侧导航的布局，才处理容器宽度。
        if (!shell || ![...shell.children].some(el => el.tagName === 'ASIDE' && el.querySelector('nav'))) return;
        shell.setAttribute('data-zb-shell', '');
        [...shell.children].forEach(el => {
            if (el !== row && el.tagName !== 'ASIDE' && !el.childElementCount && !el.textContent.trim()) el.setAttribute('data-zb-spacer', '');
        });
        row.setAttribute('data-zb-row', '');
        [...row.children].forEach(el => {
            if (el.tagName === 'ASIDE' && location.pathname.startsWith('/topic/')) el.setAttribute('data-zb-topic-sidebar', '');
        });
    }

    // 搜索页的列容器和侧栏已改版：沿稳定的 SearchMain / SearchTabs 标记定位。
    function prepareSearchLayout() {
        const root = document.documentElement;
        root.toggleAttribute('data-zb-search', location.pathname === '/search');
        if (location.pathname !== '/search') return;
        const main = document.querySelector('main.App-main');
        const column = main?.querySelector('.SearchMain');
        const container = main?.querySelector('.Search-container');
        if (!main || !column || !container) return;
        for (let el = column.parentElement; el && el !== container; el = el.parentElement) {
            el.setAttribute('data-zb-search-column', '');
        }
        const tabs = main.querySelector('.SearchTabs');
        for (let el = tabs?.parentElement; el && el !== main; el = el.parentElement) {
            el.setAttribute('data-zb-search-wrap', '');
        }
        // 只隐藏该搜索主列旁、确实包含热搜的侧栏。
        for (let el = main.parentElement, depth = 0; el && depth < 4; el = el.parentElement, depth++) {
            [...el.children].filter(child => child.tagName === 'ASIDE' && child.querySelector('.HotSearchCard')).forEach(sidebar => {
                sidebar.setAttribute('data-zb-search-sidebar', '');
            });
        }
    }

    function prepareSearchCards(scope) {
        if (location.pathname !== '/search') return;
        // AI 总结有独立的列表项容器，不扫描普通搜索结果的正文。
        forEachWithin(scope, '.SearchMain [data-za-detail-view-path-module="SearchResultList"] > *', item => {
            if (item.matches('.Card,.SearchResult-Card') || item.querySelector('.ContentItem,.SearchResult-Card')) return;
            const summary = [...item.querySelectorAll('div,span,a')].some(el =>
                !el.childElementCount && /^AI\s*智能总结$/.test(el.textContent.trim()));
            if (summary) item.setAttribute('data-zb-search-ai', '');
        });
        // 仅修饰最外层卡片，专业聚合卡内部的嵌套结果不重复加边框和留白。
        forEachWithin(scope, '.SearchMain .Card', card => {
            const nested = card.parentElement?.closest('.Card');
            if (nested?.closest('.SearchMain')) {
                card.removeAttribute('data-zb-search-card');
                card.removeAttribute('data-zb-search-special');
                return;
            }
            card.setAttribute('data-zb-search-card', '');
            const special = !card.matches('.SearchResult-Card') && !!card.querySelector(':scope > .List-item > [role=button]');
            // 读取原生选中颜色再应用配色，保留聚合卡的当前标签状态。
            card.removeAttribute('data-zb-search-special');
            if (special) card.querySelectorAll('[role=button]').forEach(button => {
                const rgb = getComputedStyle(button).color.match(/[\d.]+/g)?.map(Number) || [];
                button.toggleAttribute('data-zb-search-selected', rgb[2] > rgb[0] * 1.5 && rgb[2] > rgb[1] * 1.1);
            });
            card.toggleAttribute('data-zb-search-special', special);
            if (special) {
                const heading = card.querySelector(':scope > .List-item > [role=button]');
                heading.setAttribute('data-zb-search-special-heading', '');
                heading.querySelectorAll('div').forEach(el => {
                    if (!el.childElementCount && el.textContent.trim()) el.setAttribute('data-zb-search-badge', '');
                });
            }
        });
    }

    function hideSelectionToolbar(scope = document) {
        if (!menu_value('menu_hideSelectionToolbar')) {
            document.querySelectorAll('[data-zb-selection-toolbar]').forEach(el => el.removeAttribute('data-zb-selection-toolbar'));
            return;
        }
        const portals = new Set();
        for (const root of Array.isArray(scope) ? scope : [scope]) {
            if (root === document || root === document.body) {
                // 知乎将浮条挂在 body 下，初始扫描也不进入回答列表。
                for (const child of document.body?.children || []) {
                    if (child.tagName === 'DIV' && child.id !== 'root') portals.add(child);
                }
                continue;
            }
            // 文本、计数和按钮可以分批填充；从变更节点找回共同的浮条容器。
            for (let el = root, depth = 0; el && depth < 8; el = el.parentElement, depth++) {
                if (el.id === 'root' || el.matches('main,article,.AnswerItem,.RichText,.CommentContent')) break;
                if (el.parentElement === document.body) {
                    if (el.tagName === 'DIV') portals.add(el);
                    break;
                }
            }
        }
        portals.forEach(portal => {
            const marked = portal.hasAttribute('data-zb-selection-toolbar');
            const text = portal.textContent.replace(/\s/g, '');
            // 喜欢和评论可能显示为数字；用三个图标与复制、AI 解释共同确认。
            let toolbar = text.length <= 80 && text.includes('复制') && text.includes('AI解释') &&
                !!portal.querySelector('svg.ZDI--Repeat24') && !!portal.querySelector('svg.ZDI--Heart24') &&
                !!portal.querySelector('svg.ZDI--ChatBubble24') && !portal.isContentEditable &&
                !portal.querySelector('input,textarea,[contenteditable]:not([contenteditable="false"])');
            if (toolbar) toolbar = ['absolute', 'fixed'].includes(getComputedStyle(portal).position);
            // 容器改作其它弹层时移除标记，保留正常菜单和编辑器。
            if (marked !== toolbar) portal.toggleAttribute('data-zb-selection-toolbar', toolbar);
        });
    }

    function prepareAnswerCards(scope) {
        forEachWithin(scope, '.Question-mainColumn .AnswerItem', answer => {
            const card = answer.closest('.List-item') || answer.closest('.AnswerCard') || answer;
            if (!card.hasAttribute('data-zb-answer-card')) card.setAttribute('data-zb-answer-card', '');
            for (let el = card.parentElement; el && !el.matches('.Question-mainColumn'); el = el.parentElement) {
                if (!el.hasAttribute('data-zb-answer-list')) el.setAttribute('data-zb-answer-list', '');
            }
            queueAnswerFold(answer);
        });
    }

    function prepareComments(scope) {
        prepareComments.lists ||= new WeakSet();
        prepareComments.seen ||= new WeakSet();
        const checkedLists = new Map();
        const groupsByList = new Map();
        forEachWithin(scope, '.Comments-container .CommentContent', content => {
            const body = content.parentElement;
            if (!body) return;
            if (prepareComments.seen.has(content) && body.hasAttribute('data-zb-comment-body')) return;
            const row = body.parentElement;
            if (!row) return;
            prepareComments.seen.add(content);
            body.setAttribute('data-zb-comment-body', '');
            row.setAttribute('data-zb-comment-row', '');
            if (body.firstElementChild !== content) body.firstElementChild.setAttribute('data-zb-comment-author', '');
            if (body.lastElementChild !== content) body.lastElementChild.setAttribute('data-zb-comment-meta', '');
            let group = row;
            let outerList = null, outerGroup = null;
            for (let el = row.parentElement; el && !el.matches('.Comments-container'); el = el.parentElement) {
                if (!checkedLists.has(el)) {
                    if (prepareComments.lists.has(el)) checkedLists.set(el, true);
                    else {
                        const children = [...el.children].filter(child => child.querySelector('.CommentContent') || child.textContent.trim());
                        checkedLists.set(el, children.length > 1 && children.every(child => child.querySelector('.CommentContent')));
                    }
                }
                if (checkedLists.get(el)) { outerList = el; outerGroup = group; }
                group = el;
            }
            if (outerList) {
                if (!groupsByList.has(outerList)) groupsByList.set(outerList, new Set());
                groupsByList.get(outerList).add(outerGroup);
            }
        });
        // 同一评论列表只识别一次，新增评论只标记对应分组，避免逐条反复扫描整列。
        groupsByList.forEach((groups, list) => {
            if (!prepareComments.lists.has(list)) {
                prepareComments.lists.add(list);
                groups = new Set([...list.children].filter(child => child.querySelector('.CommentContent')));
            }
            groups.forEach(group => group.setAttribute('data-zb-comment-group', ''));
        });
    }

    function queueAnswerFold(answer) {
        queueAnswerFold.pending ||= new Set();
        queueAnswerFold.pending.add(answer);
        if (!queueAnswerFold.frame) queueAnswerFold.frame = requestAnimationFrame(flushAnswerFolds);
    }

    function invalidateAnswerFold(inner) {
        syncAnswerFoldAccess.cache?.delete(inner);
    }

    function flushAnswerFolds() {
        queueAnswerFold.frame = 0;
        const pending = queueAnswerFold.pending;
        const started = performance.now();
        const batch = [];
        for (const answer of pending) {
            pending.delete(answer);
            if (!answer.isConnected || !answer.closest('.Question-mainColumn')) continue;
            batch.push(answer);
            // 回答很多时分帧处理，给滚动和知乎自身的渲染留出时间。
            if (batch.length >= 4) break;
        }
        if (batch.length) {
            // 批量读阶段：单次读取根元素的预览高度及每条回答的 scrollHeight，避免读写交替引发重排。
            const autoFold = document.documentElement.hasAttribute('data-zb-auto-fold');
            const previewHeight = autoFold
                ? (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--zb-preview-height')) || 560)
                : 560;
            const items = batch.map(answer => {
                const inner = answer.querySelector('.RichContent-inner');
                const rich = inner?.closest('.RichContent');
                const scrollHeight = inner && autoFold && !inner.isContentEditable && !rich?.classList.contains('is-collapsed')
                    ? inner.scrollHeight : 0;
                return {answer, inner, rich, scrollHeight};
            });
            // 批量写阶段：统一更新折叠属性与按钮。
            const accessQueue = [];
            for (const item of items) {
                if (prepareAnswerFold(item.answer, item.inner, item.rich, autoFold, previewHeight, item.scrollHeight)) {
                    accessQueue.push(item);
                }
            }
            for (let i = 0; i < accessQueue.length; i++) {
                syncAnswerFoldAccess(accessQueue[i].inner);
                if (i + 1 < accessQueue.length && performance.now() - started >= 8) {
                    for (let j = i + 1; j < accessQueue.length; j++) pending.add(accessQueue[j].answer);
                    break;
                }
            }
        }
        if (pending.size) queueAnswerFold.frame = requestAnimationFrame(flushAnswerFolds);
    }

    function releaseAnswerFolds(node) {
        if (node.nodeType !== 1 || node.isConnected || !prepareAnswerFold.observedCount) return;
        const inners = [...node.querySelectorAll('.RichContent-inner')];
        if (node.matches('.RichContent-inner')) inners.push(node);
        for (const inner of inners) {
            if (!prepareAnswerFold.observed.has(inner)) continue;
            inner.removeAttribute('data-zb-folded');
            syncAnswerFoldAccess(inner);
            invalidateAnswerFold(inner);
            prepareAnswerFold.observer.unobserve(inner);
            prepareAnswerFold.observed.delete(inner);
            prepareAnswerFold.observedCount--;
            prepareAnswerFold.sizes?.delete(inner);
        }
    }

    function prepareAnswerFold(answer, inner, rich, autoFold, previewHeight, scrollHeight) {
        if (!inner || !rich) return false;
        prepareAnswerFold.buttons ||= new WeakMap();
        let button = rich.querySelector(':scope > .zb-answer-toggle');
        if (!autoFold || inner.isContentEditable) {
            button?.remove();
            inner.removeAttribute('data-zb-folded');
            if (prepareAnswerFold.observed?.has(inner)) {
                prepareAnswerFold.observer?.unobserve(inner);
                prepareAnswerFold.observed.delete(inner);
                prepareAnswerFold.observedCount = Math.max(0, (prepareAnswerFold.observedCount || 0) - 1);
            }
            prepareAnswerFold.sizes?.delete(inner);
            return true;
        }
        if (rich.classList.contains('is-collapsed')) {
            inner.removeAttribute('data-zb-folded');
            return true;
        }
        // React 替换正文后同步替换按钮，避免闭包仍操作已经移除的旧正文。
        if (button && prepareAnswerFold.buttons.get(button) !== inner) {
            button.remove();
            button = null;
        }
        // CSS 在首帧就限制预览高度；JS 只判断溢出并补充控制按钮，不再先铺全文再裁短。
        let needAccessSync = false;
        if (button && scrollHeight <= previewHeight + 1) {
            button.remove();
            button = null;
            inner.removeAttribute('data-zb-folded');
            needAccessSync = true;
        }
        if (!button && scrollHeight > previewHeight + 1) {
            if (!inner.id) {
                prepareAnswerFold.nextId = (prepareAnswerFold.nextId || 0) + 1;
                inner.id = `zb-answer-body-${prepareAnswerFold.nextId}`;
            }
            const expanded = inner.hasAttribute('data-zb-expanded');
            inner.toggleAttribute('data-zb-folded', !expanded);
            button = document.createElement('button');
            button.type = 'button';
            button.className = 'zb-answer-toggle';
            button.textContent = expanded ? '收起回答' : '展开完整回答';
            button.setAttribute('aria-controls', inner.id);
            button.setAttribute('aria-expanded', String(expanded));
            prepareAnswerFold.buttons.set(button, inner);
            const actions = rich.querySelector(':scope > .ContentItem-actions');
            rich.insertBefore(button, actions);
            button.addEventListener('click', () => {
                const wasExpanded = button.getAttribute('aria-expanded') === 'true';
                inner.toggleAttribute('data-zb-expanded', !wasExpanded);
                inner.toggleAttribute('data-zb-folded', wasExpanded);
                button.setAttribute('aria-expanded', String(!wasExpanded));
                button.textContent = wasExpanded ? '展开完整回答' : '收起回答';
                syncAnswerFoldAccess(inner);
                if (wasExpanded && inner.getBoundingClientRect().top < 0) {
                    answer.scrollIntoView({block: 'start'});
                }
            });
        }
        prepareAnswerFold.observed ||= new WeakSet();
        if (!prepareAnswerFold.observed.has(inner)) {
            prepareAnswerFold.sizes ||= new WeakMap();
            prepareAnswerFold.observer ||= new ResizeObserver(entries => {
                for (const entry of entries) {
                    const {width, height} = entry.contentRect;
                    const previous = prepareAnswerFold.sizes.get(entry.target);
                    if (previous?.width === width && previous?.height === height) continue;
                    prepareAnswerFold.sizes.set(entry.target, {width, height});
                    if (previous) invalidateAnswerFold(entry.target);
                    const owner = entry.target.closest('.Question-mainColumn .AnswerItem');
                    if (owner) queueAnswerFold(owner);
                }
            });
            prepareAnswerFold.observer.observe(inner);
            prepareAnswerFold.observed.add(inner);
            prepareAnswerFold.observedCount = (prepareAnswerFold.observedCount || 0) + 1;
        }
        if (button) {
            const expanded = inner.hasAttribute('data-zb-expanded');
            inner.toggleAttribute('data-zb-folded', !expanded);
            if (button.getAttribute('aria-expanded') !== String(expanded)) button.setAttribute('aria-expanded', String(expanded));
            const text = expanded ? '收起回答' : '展开完整回答';
            if (button.textContent !== text) button.textContent = text;
            needAccessSync = true;
        }
        return needAccessSync;
    }

    // 仅让裁切线下的节点退出辅助阅读和 Tab 顺序，保留可见摘要中的链接。
    function syncAnswerFoldAccess(inner) {
        syncAnswerFoldAccess.saved ||= new WeakMap();
        syncAnswerFoldAccess.cache ||= new WeakMap();
        const previous = syncAnswerFoldAccess.saved.get(inner);
        const imposedValue = name => name === 'aria-hidden' ? 'true' : name === 'tabindex' ? '-1' : '';
        const restore = (el, name, value) => {
            // 网站在折叠期间主动修改过的属性保留给网站处理。
            if (el.getAttribute(name) !== imposedValue(name)) return;
            if (value === null) el.removeAttribute(name);
            else if (el.getAttribute(name) !== value) el.setAttribute(name, value);
        };
        if (!inner.hasAttribute('data-zb-folded')) {
            previous?.forEach((attributes, el) => {
                for (const [name, value] of Object.entries(attributes)) restore(el, name, value);
            });
            syncAnswerFoldAccess.saved.delete(inner);
            syncAnswerFoldAccess.cache.delete(inner);
            return;
        }
        const size = {width: inner.clientWidth, height: inner.clientHeight, naturalHeight: inner.scrollHeight};
        const cached = syncAnswerFoldAccess.cache.get(inner);
        if (cached && cached.width === size.width && cached.height === size.height && cached.naturalHeight === size.naturalHeight) return;
        const limit = inner.getBoundingClientRect().bottom;
        const desired = new Map();
        const hidden = new Set();
        const remember = (el, name) => {
            if (!desired.has(el)) desired.set(el, new Set());
            desired.get(el).add(name);
        };
        const visit = el => {
            const rect = el.getBoundingClientRect();
            if (!rect.width && !rect.height) return;
            if (rect.top >= limit - 1) {
                hidden.add(el);
                remember(el, 'inert');
                remember(el, 'aria-hidden');
                return;
            }
            if (rect.bottom > limit) [...el.children].forEach(visit);
        };
        [...inner.children].forEach(visit);
        inner.querySelectorAll('a[href],button,input,select,textarea,[tabindex],[contenteditable=true]').forEach(el => {
            for (let parent = el; parent && parent !== inner; parent = parent.parentElement) {
                if (hidden.has(parent)) return;
                // 旧的脚本 inert 可能因尺寸变化而解除，只有网站原有的 inert 才直接跳过。
                if (parent.hasAttribute('inert') && previous?.get(parent)?.inert !== null) return;
            }
            if (el.getBoundingClientRect().bottom > limit) remember(el, 'tabindex');
        });
        // 所有位置读取结束后，只恢复和写入发生变化的属性，避免选字时反复改动整篇正文。
        previous?.forEach((attributes, el) => {
            for (const [name, value] of Object.entries(attributes)) {
                if (!desired.get(el)?.has(name)) restore(el, name, value);
            }
        });
        const saved = new Map();
        desired.forEach((names, el) => {
            const attributes = {};
            for (const name of names) {
                const current = el.getAttribute(name), value = imposedValue(name);
                const original = previous?.get(el);
                attributes[name] = original && name in original && current === value ? original[name] : current;
                if (current !== value) el.setAttribute(name, value);
            }
            saved.set(el, attributes);
        });
        syncAnswerFoldAccess.saved.set(inner, saved);
        syncAnswerFoldAccess.cache.set(inner, size);
        if (!syncAnswerFoldAccess.listened) syncAnswerFoldAccess.listened = new WeakSet();
        if (!syncAnswerFoldAccess.listened.has(inner)) {
            inner.addEventListener('focusin', event => {
                if (inner.hasAttribute('data-zb-folded') && event.target.getBoundingClientRect().bottom > inner.getBoundingClientRect().bottom) {
                    inner.closest('.RichContent')?.querySelector(':scope > .zb-answer-toggle')?.click();
                }
            });
            syncAnswerFoldAccess.listened.add(inner);
        }
    }

    function searchStyles() {
        return `
/* 2026 搜索页：统一导航、结果和筛选，隐藏 AI 总结。 */
html[data-zb-search] {
    --zb-search-bg: #fff; --zb-search-text: #253343; --zb-search-muted: #64748b;
    --zb-search-line: #e3e8ef; --zb-search-soft: #f3f6fa; --zb-search-accent: #2563eb;
    --zb-search-selected: #eaf1ff;
}
html[data-zb-search][data-theme=dark] {
    --zb-search-bg: #2d333b; --zb-search-text: #d3dce7; --zb-search-muted: #9baabd;
    --zb-search-line: #414b58; --zb-search-soft: #252c35; --zb-search-accent: #79b8ff;
    --zb-search-selected: #33465e;
}
html[data-zb-search] [data-zb-search-ai] {display: none !important;}
/* 首屏 CSS 回退，异步挂载后由语义标记接管。 */
html[data-zb-search] [data-za-detail-view-path-module=SearchResultList] > .css-9x92ah:not(:has(.ContentItem)) {display: none !important;}
html[data-zb-search][data-zb-wide-layout] [data-zb-search-sidebar] {display: none !important;}
html[data-zb-search][data-zb-wide-layout] main.App-main {
    width: 100% !important; max-width: var(--zb-width) !important; margin-inline: auto !important; min-width: 0 !important;
}
html[data-zb-search] [data-zb-search-wrap] {box-sizing: border-box; min-width: 0 !important;}
html[data-zb-search][data-zb-wide-layout] [data-zb-search-wrap],
html[data-zb-search][data-zb-wide-layout] .Search-container,
html[data-zb-search][data-zb-wide-layout] [data-zb-search-column],
html[data-zb-search][data-zb-wide-layout] .SearchMain {
    width: 100% !important; max-width: none !important; min-width: 0 !important; padding-inline: 0 !important; margin-inline: 0 !important; box-sizing: border-box;
}
html[data-zb-search] .SearchMain :is(.ListShortcut,.List) {width: 100% !important; min-width: 0 !important; background: transparent !important; box-shadow: none !important;}
html[data-zb-search] main .SearchTabs {margin-bottom: 18px;}
html[data-zb-search] .SearchTabs {
    width: 100% !important; box-sizing: border-box; padding: 4px 18px !important;
    border: 1px solid var(--zb-search-line); border-radius: 16px; background: var(--zb-search-bg) !important; box-shadow: none !important;
}
html[data-zb-search] .SearchTabs-inner {width: 100% !important; min-width: 0 !important; padding: 0 !important; box-sizing: border-box;}
html[data-zb-search] .SearchTabs-actions {display: flex; align-items: center; gap: 16px; width: 100% !important; min-width: 0;}
html[data-zb-search] .SearchTabs .Tabs {display: flex; flex: 1 1 0%; min-width: 0; overflow-x: auto; white-space: nowrap; scrollbar-width: thin;}
html[data-zb-search] .SearchTabs .Tabs > span {flex: none;}
html[data-zb-search] .SearchTabs .Tabs-item {padding-inline: 12px !important;}
html[data-zb-search] .SearchTabs .Tabs-link {color: var(--zb-search-muted) !important; font-size: 15px;}
html[data-zb-search] .SearchTabs .Tabs-link:is(.is-active,:hover) {color: var(--zb-search-accent) !important;}
html[data-zb-search] .SearchTabs-customFilterEntry {flex: none; color: var(--zb-search-muted) !important; cursor: pointer; padding: 8px; border-radius: 8px;}
html[data-zb-search] .SearchTabs-customFilterEntry:hover {background: var(--zb-search-soft); color: var(--zb-search-accent) !important;}
html[data-zb-search] .SearchTabs-customFilter {width: 100% !important; padding: 12px 0 6px !important; border-top: 1px solid var(--zb-search-line); box-sizing: border-box;}
html[data-zb-search] .SearchTabs-customFilter--group {display: flex; flex-wrap: wrap; gap: 8px; height: auto !important; margin: 0 0 8px !important;}
html[data-zb-search] .SearchTabs-customFilter--group > li {flex: none; width: auto !important; height: auto !important; margin: 0 !important;}
html[data-zb-search] .SearchTabs-customFilter--tag {color: var(--zb-search-muted) !important; border-radius: 8px !important; padding: 6px 12px; min-height: 32px; line-height: 20px; box-sizing: border-box;}
html[data-zb-search] .SearchTabs-customFilter--tag:is(.tag-selected,:hover) {color: var(--zb-search-accent) !important; background: var(--zb-search-selected) !important;}
html[data-zb-search] [data-zb-search-card] {
    margin: 0 0 16px !important; padding: 24px !important; border: 1px solid var(--zb-search-line) !important;
    border-radius: 16px !important; background: var(--zb-search-bg) !important; color: var(--zb-search-text) !important; box-shadow: none !important; box-sizing: border-box;
}
html[data-zb-search] [data-zb-search-card] > .List-item {padding: 0 !important; border: 0 !important;}
html[data-zb-search] [data-zb-search-card] .ContentItem-title {margin: 0 0 12px !important; font-size: 18px; line-height: 1.6; overflow-wrap: anywhere;}
html[data-zb-search] [data-zb-search-card] .ContentItem-title a {color: var(--zb-search-text) !important;}
html[data-zb-search] [data-zb-search-card] .ContentItem-title a:hover {color: var(--zb-search-accent) !important;}
html[data-zb-search] [data-zb-search-card] .RichContent-inner {line-height: 1.85; color: var(--zb-search-text) !important; overflow-wrap: anywhere;}
html[data-zb-search] [data-zb-search-card] .ContentItem-actions {margin: 14px 0 0 !important; padding: 0 !important; background: transparent !important; color: var(--zb-search-muted) !important; flex-wrap: wrap; gap: 6px 14px;}
html[data-zb-search] [data-zb-search-card] .RichContent-cover {border-radius: 10px; overflow: hidden;}
html[data-zb-search] [data-zb-search-card] .Highlight em {color: #c2413b !important; font-style: normal;}
html[data-zb-search][data-theme=dark] [data-zb-search-card] .Highlight em {color: #ff9990 !important;}
html[data-zb-search] [data-zb-search-card] .SearchItem-avatarWrapper img {border-radius: 12px;}
html[data-zb-search] [data-zb-search-card] .SearchItem-meta {color: var(--zb-search-text) !important;}
html[data-zb-search] [data-zb-search-card] :is(.ContentItem-status,.Search-statusLink) {color: var(--zb-search-muted) !important;}
/* 专业等聚合卡：修复亮色标签、分隔线与不可读的次级文字。 */
html[data-zb-search] [data-zb-search-special] {line-height: 1.75;}
html[data-zb-search] [data-zb-search-special] [role=button] {color: var(--zb-search-text) !important; border-color: var(--zb-search-line) !important;}
html[data-zb-search] [data-zb-search-special] [role=button]:not(:has([role=button])) {background: var(--zb-search-soft) !important; border-radius: 8px; padding: 5px 10px;}
html[data-zb-search] [data-zb-search-special] [role=button][data-zb-search-special-heading] {padding: 0 0 18px !important; background: transparent !important; font-size: 21px; border-radius: 0; border-bottom: 1px solid var(--zb-search-line);}
html[data-zb-search] [data-zb-search-special] [data-zb-search-badge] {background: var(--zb-search-soft) !important; color: var(--zb-search-muted) !important; padding: 2px 6px; border-radius: 5px; font-size: 12px;}
html[data-zb-search] [data-zb-search-special] div {border-color: var(--zb-search-line) !important;}
html[data-zb-search] [data-zb-search-special] [role=button]:hover {color: var(--zb-search-accent) !important;}
html[data-zb-search] [data-zb-search-special] [role=button][data-zb-search-selected] {color: var(--zb-search-accent) !important; background: var(--zb-search-selected) !important;}
html[data-zb-search] [data-zb-search-special] .Card {background: transparent !important; box-shadow: none !important; border-radius: 0 !important;}
html[data-zb-search] [data-zb-search-special] .SearchResult-Card {margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--zb-search-line);}
html[data-zb-search] [data-zb-search-special] .SearchResult-Card .List-item {padding: 0 !important;}
html[data-zb-search] [data-zb-search-special] em {color: var(--zb-search-accent) !important; font-style: normal;}
html[data-zb-search] .SearchTabs :is(a,[role=button]):focus-visible,
html[data-zb-search] [data-zb-search-card] :is(a,button,[role=button]):focus-visible {outline: 2px solid var(--zb-search-accent); outline-offset: 3px;}
@media (max-width: 700px) {
    html[data-zb-search][data-zb-wide-layout][data-zb-lean] [data-zb-shell] {padding-inline: 10px;}
    html[data-zb-search] .SearchTabs {padding-inline: 8px !important; border-radius: 12px;}
    html[data-zb-search] .SearchTabs-actions {gap: 4px;}
    html[data-zb-search] .SearchTabs .Tabs-item {padding-inline: 9px !important;}
    html[data-zb-search] [data-zb-search-card] {padding: 18px !important; border-radius: 12px !important; margin-bottom: 12px !important;}
    html[data-zb-search] [data-zb-search-card] .ContentItem-title {font-size: 17px;}
}
`;
    }

    function leanStyles() {
        const questionFontSize = GM_getValue('menu_widescreenDisplayQuestionFontSize');
        const questionFontSizeRule = ['16px', '17px'].includes(questionFontSize) ? `font-size: ${questionFontSize}; ` : '';
        return `
/* 2026 新版首页：保留左导航和发布入口，内容区域自适应。 */
html[data-zb-home-wide] .Topstory {width: 100% !important; min-width: 0 !important;}
html[data-zb-home-wide] .Topstory-container {width: 100% !important; max-width: var(--zb-width) !important; margin-inline: auto !important; box-sizing: border-box;}
html[data-zb-wide-layout][data-zb-lean] [data-zb-row] {flex: 1 1 0% !important; width: 0 !important; min-width: 0 !important;}
html[data-zb-wide-layout][data-zb-lean] [data-zb-shell] {padding-inline: 20px; box-sizing: border-box;}
html[data-zb-wide-layout][data-zb-lean] [data-zb-spacer] {display: none !important;}
html[data-zb-hide-left] [data-zb-leftnav] {display: none !important;}
html[data-zb-hide-articles] .TopstoryItem[data-zb-article] {display: none !important;}
html[data-zb-topic][data-zb-wide-layout] [data-zb-topic-sidebar] {display: none !important;}
html[data-zb-topic][data-zb-wide-layout][data-zb-lean] main > [data-za-detail-view-path-module=TopicItem] {width: 100% !important; max-width: var(--zb-width); margin-inline: auto; padding-inline: 20px; box-sizing: border-box;}
html[data-zb-topic][data-zb-wide-layout][data-zb-lean] [data-za-detail-view-path-module=TopicItem] > div,
html[data-zb-topic][data-zb-wide-layout][data-zb-lean] [data-za-detail-view-path-module=TopicItem] .ListShortcut {width: 100% !important; min-width: 0 !important; box-sizing: border-box;}
html[data-zb-topic][data-zb-lean] .Card {border-radius: 16px !important;}
html[data-zb-wide-layout][data-zb-lean] [data-zb-main-wrap],
html[data-zb-wide-layout][data-zb-lean] main.App-main {width: 100% !important; min-width: 0 !important; max-width: none !important;}
html[data-zb-home-wide][data-zb-lean] .Topstory-mainColumn {padding-inline: 20px !important;}
html[data-zb-home-wide][data-zb-lean] .Topstory-mainColumnCard {width: 100% !important;}
html[data-zb-lean] .LeanAppHeaderBar > div {width: 100% !important; margin-inline: 0 !important; box-sizing: border-box; padding-inline: 24px !important;}
html[data-zb-lean] .ContentItem-actions {margin: 0 !important; flex-wrap: wrap;}
html[data-zb-lean] .RichContent-inner, html[data-zb-lean] .ContentItem-title {overflow-wrap: anywhere;}
html[data-zb-lean] .WriteArea {box-sizing: border-box; max-width: 100%;}
html[data-zb-lean] .TopstoryItem {border-radius: 16px !important; padding: 20px !important; margin-bottom: 14px !important; box-sizing: border-box; border: 1px solid rgba(133,144,166,.12);}
html[data-zb-lean] .WriteArea {border-radius: 16px !important;}
html[data-zb-lean] .Topstory :is(.Topstory-mainColumnCard,.Topstory-content,.Topstory-recommend,.Topstory-follow,.ListShortcut),
html[data-zb-lean] .Topstory #TopstoryContent,
html[data-zb-lean] .Topstory #TopstoryContent > div:first-child {background: transparent !important; box-shadow: none !important;}
html[data-zb-lean] .TopstoryItem .ContentItem-title {margin: 0 0 10px !important; line-height: 1.5;}
html[data-zb-lean] .TopstoryItem .RichContent-inner {line-height: 1.8;}
/* 只隐藏看山狗入口，保留正常的回到顶部等工具。 */
.KanshanCornerButton, .CornerAnimayedFlex--kanshanEntry {display: none !important;}
/* 仅隐藏已确认的划词浮条，不依赖构建类名，也不改变正文选区。 */
[data-zb-selection-toolbar] {display: none !important;}
/* 回答间文字链广告、侧栏广告和信息流广告。 */
.pc-article-answer-text-chain, .pc-article-answer-big-img, .Pc-card.Card, .TopstoryItem--advertCard,
.Pc-Business-Card-PcTopFeedBanner, .Topstory-advertCard, .Pc-feedAd-container {display: none !important;}
/* 问题页使用单一面板，标题、操作和回答列表共享同一条网格线。 */
html[data-zb-question][data-zb-wide-layout][data-zb-lean] [data-za-detail-view-path-module="QuestionDescription"],
html[data-zb-question][data-zb-wide-layout][data-zb-lean] [data-za-detail-view-path-module="QuestionItem"] {width: min(var(--zb-width), calc(100vw - 48px)) !important; min-width: 0 !important; max-width: min(var(--zb-width), calc(100vw - 48px)) !important; margin-inline: auto !important; box-sizing: border-box;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader[data-zb-question-header] {width: 100% !important; max-width: 100% !important; margin: 16px 0 20px !important; padding: 0 !important; overflow: hidden; border: 1px solid rgba(133,144,166,.18) !important; border-radius: 16px !important; box-sizing: border-box; background: #fff !important;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean][data-theme=dark] .QuestionHeader[data-zb-question-header] {background: #2d333b !important; border-color: #3b444f !important;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader[data-zb-question-header]:has(.QuestionHeader-content[data-zb-question-content]) .QuestionHeader-content.isLogin {display: none !important;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader-content[data-zb-question-content] {display: block !important; width: 100% !important; max-width: none !important; min-width: 0 !important; padding: 0 !important; box-sizing: border-box; background: transparent !important;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader-main[data-zb-question-heading] {width: auto !important; min-width: 0; max-width: none !important; margin: 0 !important; padding: 28px 32px 26px !important; border: 0 !important; border-radius: 0 !important; box-sizing: border-box; background: transparent !important;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean] [data-zb-question-stats] {display: none !important;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader-footer {margin: 0 !important; padding: 0 !important; border-top: 1px solid rgba(133,144,166,.18) !important; background: transparent !important;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean][data-theme=dark] .QuestionHeader-footer {border-top-color: #3b444f !important;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader-footer-inner {display: block !important; width: 100% !important; max-width: none !important; padding: 16px 32px !important; box-sizing: border-box;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader-footer-main[data-zb-question-operations] {display: flex !important; flex-direction: row !important; flex-wrap: wrap; align-items: center; gap: 10px 18px; width: 100% !important; max-width: none !important; min-width: 0; padding: 0 !important; margin: 0 !important;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader-footer-main[data-zb-question-operations] .QuestionButtonGroup {flex: 0 0 auto;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader-footer-main[data-zb-question-operations] .QuestionHeaderActions {display: flex !important; flex: 1 1 420px; min-width: 0; flex-wrap: wrap; align-items: center; gap: 4px 14px;}
html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader-footer-main[data-zb-question-operations] .QuestionHeaderActions > * {margin: 0 !important;}
/* 回答列不能依赖宽屏开关状态，始终与问题页主面板对齐。 */
html[data-zb-question][data-zb-wide-layout] main.App-main,
html[data-zb-question][data-zb-wide-layout] .QuestionPage {width: min(var(--zb-width), calc(100vw - 48px)) !important; min-width: 0 !important; max-width: min(var(--zb-width), calc(100vw - 48px)) !important; margin-inline: auto !important; box-sizing: border-box;}
html[data-zb-question][data-zb-wide-layout] [data-zb-main-wrap],
html[data-zb-question][data-zb-wide-layout] [data-zb-question-wrap] {width: 100% !important; min-width: 0 !important; max-width: none !important; margin-inline: 0 !important; padding-inline: 0 !important; box-sizing: border-box; flex: 1 1 auto !important;}
html[data-zb-question][data-zb-wide-layout] .Question-mainColumn + .Question-sideColumn,
html[data-zb-question][data-zb-wide-layout] .Question-sideColumn,
html[data-zb-question][data-zb-wide-layout] .GlobalSideBar {display: none !important;}
html[data-zb-question][data-zb-wide-layout] .Question-mainColumn,
html[data-zb-question][data-zb-wide-layout] .Question-mainColumn .List,
html[data-zb-question][data-zb-wide-layout] .Question-mainColumn .ListShortcut,
html[data-zb-question][data-zb-wide-layout] .Question-mainColumn > .Card,
html[data-zb-question][data-zb-wide-layout] .Question-mainColumn .AnswersNavWrapper,
html[data-zb-question][data-zb-wide-layout] .Question-mainColumn .List > *,
html[data-zb-question][data-zb-wide-layout] .Question-mainColumn .List-item,
html[data-zb-question][data-zb-wide-layout] .Question-mainColumn .AnswerItem,
html[data-zb-question][data-zb-wide-layout] [data-zb-answer-card] {width: 100% !important; min-width: 0 !important; max-width: none !important; margin-left: 0 !important; margin-right: 0 !important; box-sizing: border-box;}
html[data-zb-question][data-zb-lean] .Question-mainColumn .Card {border-radius: 16px !important;}
html[data-zb-question][data-zb-lean] .Question-mainColumn .AnswerItem {padding: 22px 24px; box-sizing: border-box;}
html[data-zb-question][data-zb-lean] .Question-mainColumn .RichContent-inner {max-width: none; ${questionFontSizeRule}line-height: 1.8; overflow-wrap: anywhere;}
html[data-zb-question][data-zb-lean] .Question-mainColumn .RichContent-inner img {max-width: 100%; height: auto;}
html[data-zb-question] [data-zb-answer-list] {background: transparent !important; box-shadow: none !important;}
html[data-zb-question] [data-zb-answer-card] {margin-block: 16px !important; border: 1px solid rgba(133,144,166,.16) !important; border-radius: 16px !important; box-shadow: none !important; background: #fff !important;}
html[data-zb-question] [data-zb-answer-card]:not(.AnswerItem) {padding: 0 !important;}
html[data-zb-question] [data-zb-answer-card] .AnswerItem {padding: 24px !important;}
html[data-zb-question][data-theme=dark] [data-zb-answer-card] {background: #2d333b !important; border-color: #3b444f !important;}
html[data-zb-question] [data-zb-question-heading] {margin: 16px auto 20px; padding: 24px 28px; border-radius: 18px; border: 1px solid rgba(133,144,166,.18); box-sizing: border-box;}
html[data-zb-question][data-theme=dark] [data-zb-question-heading] {background: #2d333b !important; border-color: #3b444f;}
html[data-zb-question] [data-zb-question-heading] h1 {margin: 16px 0 20px !important; font-size: clamp(20px, 1.6vw, 24px) !important; line-height: 1.5 !important; letter-spacing: .2px; font-weight: 650;}
html[data-zb-question][data-theme=dark] [data-zb-question-heading] h1 {color: #dce5f0 !important;}
html[data-zb-question] [data-zb-question-tags] {display: flex; flex-wrap: wrap; gap: 8px;}
html[data-zb-question] [data-zb-question-heading] .Tag {margin: 0 !important; border-radius: 8px !important; padding: 2px 6px !important; height: auto !important;}
html[data-zb-question][data-theme=dark] [data-zb-question-heading] :is(.Tag,.Tag-content,.TopicLink,.TopicLink > div) {background: #344255 !important; color: #b9d3f3 !important; border: 0 !important;}
html[data-zb-question] [data-zb-question-heading] a[href*="/topic/"]:has(img) {margin-block: 18px; padding: 12px; border-radius: 12px !important; box-sizing: border-box;}
html[data-zb-question][data-theme=dark] [data-zb-question-heading] a[href*="/topic/"]:has(img) {background: #293039 !important;}
html[data-zb-question][data-theme=dark] [data-zb-question-heading] a[href*="/topic/"]:has(img) button {background: #354151 !important; color: #c6d0dc !important; border: 1px solid #465363 !important;}
html[data-zb-question] [data-zb-question-heading] button {border-radius: 9px !important; min-height: 34px;}
html[data-zb-question][data-theme=dark] [data-zb-question-heading] .Button--plain {color: #aab8ca !important;}
html[data-zb-question][data-theme=dark] [data-zb-question-heading] .Button--grey {border-color: #526071 !important; color: #c6d0dc !important;}
html[data-zb-question] [data-zb-question-operations] {display: flex !important; flex-direction: column; align-items: stretch !important; gap: 10px; margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(133,144,166,.16);}
html[data-zb-question] [data-zb-question-operations] .QuestionButtonGroup {display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0 !important;}
html[data-zb-question] [data-zb-question-operations] .QuestionButtonGroup > button {margin: 0 !important; min-height: 38px; padding-inline: 16px; font-size: 14px;}
html[data-zb-question] [data-zb-question-operations] .WriteAnswerButton {order: -1; font-weight: 600;}
html[data-zb-question] [data-zb-question-heading] [data-zb-question-operations] .QuestionButtonGroup-invite {border-color: transparent !important; background: transparent !important; color: #526476; padding-inline: 8px;}
html[data-zb-question] [data-zb-question-heading] [data-zb-question-operations] .QuestionButtonGroup-invite:hover {background: rgba(88,152,255,.08) !important;}
html[data-zb-question] [data-zb-question-secondary] {display: flex !important; flex-wrap: wrap; align-items: center; justify-content: flex-start !important; gap: 4px 16px; min-width: 0; width: 100%; margin: 0 !important; font-size: 13px;}
html[data-zb-question] [data-zb-question-secondary] > * {margin: 0 !important; flex: 0 0 auto;}
html[data-zb-question] [data-zb-question-secondary] button {font-size: 13px; min-height: 34px;}
html[data-zb-question] [data-zb-question-secondary] button[aria-label="更多"] {min-width: 34px; padding-inline: 8px;}
html[data-zb-question] [data-zb-question-stat] {order: 1; display: inline-flex; align-items: center; gap: 5px; color: #526476; font-size: 13px; font-variant-numeric: tabular-nums;}
html[data-zb-question][data-theme=dark] :is([data-zb-question-stat],.QuestionButtonGroup-invite) {color: #9baabd !important;}
html[data-zb-question] [data-zb-question-heading] button:focus-visible {outline: 2px solid #5898ff; outline-offset: 3px;}
/* 限高与正文同时生效，避免长篇回答先撑高页面、随后又被 JS 缩短。 */
html[data-zb-auto-fold] {--zb-preview-height: 560px;}
html[data-zb-auto-fold] .Question-mainColumn .AnswerItem .RichContent:not(.is-collapsed):not([contenteditable=true]) .RichContent-inner:not([data-zb-expanded]):not([contenteditable=true]) {max-height: var(--zb-preview-height) !important; overflow: hidden !important;}
html[data-zb-auto-fold] .RichContent-inner[data-zb-folded] {position: relative;}
html[data-zb-auto-fold] .RichContent-inner[data-zb-folded]::after {content: ''; position: absolute; inset: auto 0 0; height: 80px; pointer-events: none; background: linear-gradient(transparent, #fff);}
html[data-zb-auto-fold][data-theme=dark] .RichContent-inner[data-zb-folded]::after {background: linear-gradient(transparent, #2d333b);}
.RichContent.is-collapsed > .zb-answer-toggle {display: none !important;}
.zb-answer-toggle {display: block; width: 100%; margin: 12px 0 18px; padding: 12px; border: 1px solid rgba(133,144,166,.22); border-radius: 10px; background: transparent; color: #1769c2; font-size: 15px; cursor: pointer;}
html[data-theme=dark] .zb-answer-toggle {color: #79b8ff; border-color: #46505e;}
.zb-answer-toggle:hover {background: rgba(88,152,255,.08);}
.zb-answer-toggle:focus-visible {outline: 2px solid #5898ff; outline-offset: 2px;}
html[data-zb-lean][data-theme=dark] body {background: #22272e !important; color: #adbac7 !important;}
html[data-zb-lean][data-theme=dark] [data-zb-header-host],
html[data-zb-lean][data-theme=dark] .LeanAppHeaderBar,
html[data-zb-lean][data-theme=dark] aside nav,
html[data-zb-lean][data-theme=dark] .WriteArea,
html[data-zb-lean][data-theme=dark] .TopstoryItem {background: #2d333b !important; color: #adbac7 !important; border-color: #444c56 !important;}
html[data-zb-lean][data-theme=dark] .Topstory .ContentItem-title a {color: #c4cfda !important;}
html[data-zb-lean][data-theme=dark] header nav a,
html[data-zb-lean][data-theme=dark] [data-zb-leftnav] nav a {color: #adbac7 !important;}
html[data-zb-lean][data-theme=dark] header nav a[aria-current=page] {color: #5898ff !important;}
html[data-zb-lean][data-theme=dark] .WriteArea [class] {color: inherit;}
/* 新评论组件大量使用构建类名；以稳定的评论根节点约束配色。 */
html[data-theme=dark] .Comments-container,
html[data-theme=dark] [data-zb-hot-comment] {background: #2d333b !important; color: #c6d0dc !important; border: 0 !important; border-radius: 12px; box-shadow: none !important;}
html[data-theme=dark] .Comments-container {margin-top: 16px; padding-top: 14px; border-top: 1px solid #414b58 !important;}
html[data-theme=dark] .Comments-container :is(div,span,p,a,button,label,h2,h3,section),
html[data-theme=dark] [data-zb-hot-comment] :is(div,span,p,a,button) {color: #c6d0dc !important; border-color: #414b58 !important;}
html[data-theme=dark] .Comments-container div,
html[data-theme=dark] [data-zb-hot-comment] div {background-color: transparent !important;}
html[data-theme=dark] .Comments-container :is(div,section) {border: 0 !important; box-shadow: none !important;}
html[data-theme=dark] .Comments-container .CommentContent,
html[data-theme=dark] .Comments-container .CommentContent :is(p,span) {color: #c6d0dc !important; line-height: 1.8; font-size: 15px;}
html[data-theme=dark] .Comments-container a[href*="/people/"],
html[data-theme=dark] [data-zb-hot-comment] a[href*="/people/"] {color: #d7e0eb !important; font-weight: 600;}
html[data-theme=dark] .Question-mainColumn .RichContent-inner,
html[data-theme=dark] .Question-mainColumn .RichContent-inner .RichText {color: #c6d0dc !important;}
html[data-theme=dark] .Comments-container .CommentContent a,
html[data-theme=dark] .RichContent .RichText a {color: #79b8ff !important;}
html[data-theme=dark] .Comments-container :is(time,small),
html[data-theme=dark] .Comments-container [data-zb-comment-meta],
html[data-theme=dark] .Comments-container [data-zb-comment-meta] :is(span,button) {color: #9baabd !important;}
html[data-theme=dark] .Comments-container :is(input,textarea,[contenteditable=true]) {background: #293039 !important; color: #c6d0dc !important; caret-color: #c6d0dc; border: 1px solid #46515f !important; border-radius: 10px; padding: 10px 12px; box-shadow: none !important;}
html[data-theme=dark] .Comments-container :is(input,textarea,[contenteditable=true]):focus {outline: 2px solid #5898ff; outline-offset: 2px;}
html[data-theme=dark] .Comments-container button:disabled {color: #8493a8 !important; opacity: .65;}
html[data-theme=dark] .Comments-container .CommentContent p {margin-block: 4px;}
/* 评论区与正文宽度对齐，铺满当前卡片。 */
.Comments-container {width: 100%; max-width: none; margin-inline: 0 !important; box-sizing: border-box;}
.Comments-container [data-zb-comment-row] {padding-block: 9px; gap: 12px; align-items: flex-start;}
.Comments-container [data-zb-comment-body] {min-width: 0; flex: 1;}
.Comments-container [data-zb-comment-author] {margin-bottom: 4px; font-size: 14px; line-height: 1.6;}
.Comments-container .CommentContent {font-size: 15px; line-height: 1.8;}
.Comments-container [data-zb-comment-meta] {margin-top: 5px; font-size: 13px; line-height: 1.6;}
.Comments-container [data-zb-comment-group] {padding-block: 6px;}
.Comments-container [data-zb-comment-group] + [data-zb-comment-group] {border-top: 1px solid #dce2ea !important;}
html[data-theme=dark] .Comments-container [data-zb-comment-group] + [data-zb-comment-group] {border-top-color: #3b4551 !important;}
.Comments-container [data-zb-comment-group] > div:not(:first-child) {margin-left: 0 !important;}
.Comments-container [data-zb-comment-row] img.Avatar {border-radius: 50%;}
.Comments-container :is(button,a):focus-visible {outline: 2px solid #5898ff; outline-offset: 3px; border-radius: 4px;}
/* Draft 的提示文字不在可编辑节点内，需要与输入文字使用相同的起点。 */
.Comments-container .DraftEditor-root {position: relative; font-family: inherit; font-size: 14px; line-height: 24px;}
.Comments-container .DraftEditor-root .public-DraftEditor-content {box-sizing: border-box; width: 100%; min-height: 46px; padding: 10px 12px; font-family: inherit; font-size: 14px; line-height: 24px;}
.Comments-container .DraftEditor-root .public-DraftStyleDefault-block {margin: 0; font-size: inherit; line-height: 24px;}
.Comments-container .public-DraftEditorPlaceholder-root {position: absolute; top: 11px; left: 13px; right: 13px; margin: 0; padding: 0; font-family: inherit; font-size: 14px; line-height: 24px; pointer-events: none;}
.Comments-container .public-DraftEditorPlaceholder-inner {font-family: inherit; font-size: 14px; line-height: 24px;}
html[data-theme=dark] .Comments-container .public-DraftEditorPlaceholder-inner {color: #9baabd !important;}
.Comments-container .Button--secondary {display: inline-flex; align-items: center; justify-content: center; gap: 4px; box-sizing: border-box; height: 34px; min-height: 34px; padding: 6px 10px; border-radius: 8px; font-family: inherit; font-size: 13px; font-weight: 400; line-height: 20px; vertical-align: middle;}
.Comments-container .Button--secondary > span {display: inline-flex; align-items: center; height: auto; line-height: 20px;}
.Comments-container .Button--secondary svg {flex-shrink: 0; width: 18px; height: 18px; vertical-align: middle;}
html[data-theme=dark] .Comments-container .Button--secondary {background: #343d49 !important; color: #dce6f0 !important;}
html[data-theme=dark] .Comments-container .Button--primary {background: #2f6feb !important; color: #fff !important;}
html[data-theme=dark] .QuestionPage a[href*="/topic/"]:has(img) {background: #2d333b !important; border: 1px solid #444c56; border-radius: 12px;}
html[data-theme=dark] .QuestionPage a[href*="/topic/"]:has(img) :is(div,span,strong) {color: #dce6f0 !important;}
html[data-theme=dark] .LeanAppHeaderBar :is(.Messages-icon,.Notifications-icon) {color: #bdc9d8 !important;}
[data-zb-header-host] {transition: transform .18s ease !important;}
html[data-zb-header-hidden] [data-zb-header-host]:not(:focus-within):not(:hover) {transform: translateY(-110%) !important; pointer-events: none;}
@media (max-width: 700px) {
    html[data-zb-question][data-zb-wide-layout][data-zb-lean] main.App-main,
    html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionPage,
    html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader {width: 100% !important; max-width: 100% !important; min-width: 0 !important;}
    html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader[data-zb-question-header] {margin: 10px 0 14px !important; border-radius: 12px !important;}
    html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader-main[data-zb-question-heading] {padding: 20px 18px 18px !important;}
    html[data-zb-question][data-zb-wide-layout][data-zb-lean] .QuestionHeader-footer-inner {padding: 12px 18px !important;}
    html[data-zb-question] [data-zb-question-heading] {padding: 18px;}
    html[data-zb-question] [data-zb-question-operations] .QuestionButtonGroup {gap: 8px;}
    html[data-zb-question] [data-zb-question-operations] .QuestionButtonGroup > button {min-height: 40px; padding-inline: 12px;}
    html[data-zb-question] [data-zb-question-secondary] {gap: 2px 12px;}
    .Comments-container [data-zb-comment-group] > div:not(:first-child) {margin-left: 0 !important;}
    html[data-zb-auto-fold] {--zb-preview-height: 420px;}
    html[data-zb-question] [data-zb-answer-card] .AnswerItem {padding: 18px !important;}
    html[data-zb-home-wide][data-zb-lean] .Topstory-mainColumn {padding-inline: 8px !important;}
    html[data-zb-lean] .LeanAppHeaderBar > div {padding-inline: 12px !important;}
}
@media (prefers-reduced-motion: reduce) {[data-zb-header-host] {transition: none !important;}}
/* 静态标签提示内容类型，不隐藏回答或干预原生加载节点。 */
.AnswerItem .zb-paid-badge {display: inline-flex !important; align-items: center; flex-shrink: 0; margin-inline-start: 8px; padding: 1px 7px; border: 1px solid #e09a21; border-radius: 5px; background: #fff0cf !important; color: #9a4a00 !important; font-size: 12px !important; font-weight: 750 !important; line-height: 20px !important; white-space: nowrap; vertical-align: middle;}
.AnswerItem .zb-paid-badge[data-type="paid"] {background: #ffe4e4 !important; color: #b42332 !important; border-color: #ed9098;}
html[data-theme=dark] .AnswerItem .zb-paid-badge {background: #513716 !important; color: #ffd18b !important; border-color: #ae791e;}
html[data-theme=dark] .AnswerItem .zb-paid-badge[data-type="paid"] {background: #532730 !important; color: #ffb6bd !important; border-color: #b65868;}
`;
    }

    function hideTitle() {
        if (hideTitle.started) return;
        hideTitle.started = true;
        let previous = window.scrollY, pending = false;
        window.addEventListener('scroll', () => {
            if (pending) return;
            pending = true;
            requestAnimationFrame(() => {
                pending = false;
                const current = window.scrollY, delta = current - previous;
                if (!menu_value('menu_hideTitle') || current < 80 || delta < -4) {
                    document.documentElement.toggleAttribute('data-zb-header-hidden', false);
                } else if (delta > 4 && !document.activeElement?.closest('header')) {
                    document.documentElement.toggleAttribute('data-zb-header-hidden', true);
                }
                if (Math.abs(delta) > 4 || current < 80) previous = current;
            });
        }, {passive: true});
    }

    function getTheme() {
        return document.documentElement.getAttribute('data-theme') || 'light';
    }

    // 只修改页面主题，不写 Cookie、不刷新，避免干扰正在阅读的内容。
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }


    // 自定义 urlchange 事件（用来监听 URL 变化）
    function addUrlChangeEvent() {
        history.pushState = ( f => function pushState(){
            var ret = f.apply(this, arguments);
            window.dispatchEvent(new Event('pushstate'));
            window.dispatchEvent(new Event('urlchange'));
            return ret;
        })(history.pushState);

        history.replaceState = ( f => function replaceState(){
            var ret = f.apply(this, arguments);
            window.dispatchEvent(new Event('replacestate'));
            window.dispatchEvent(new Event('urlchange'));
            return ret;
        })(history.replaceState);

        window.addEventListener('popstate',()=>{
            window.dispatchEvent(new Event('urlchange'))
        });
    }
})();
