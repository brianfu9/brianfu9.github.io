(function () {
    'use strict';
    var STYLES = [
        { id: 'ls', label: 'ls', blurb: 'TUI table — arrow keys, Enter opens' },
        { id: 'grid', label: 'grid', blurb: 'Current card grid, refined' },
        { id: 'find', label: 'find', blurb: 'Directory listing, expandable rows' },
        { id: 'man', label: 'man', blurb: 'Editorial — featured + index' },
        { id: 'log', label: 'log', blurb: 'cat projects.log — chronological' },
        { id: 'tmux', label: 'tmux', blurb: 'Panes with a session status bar' }
    ];
    var state = { style: 'ls', showAll: false, query: '', data: [] };
    var stage = document.getElementById('ps-stage');
    var tabsEl = document.getElementById('ps-tabs');

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function tags(p) { return p.tags || p.stack || []; }
    function links(p) {
        var out = [];
        if (p.live) out.push('<a href="' + esc(p.live) + '" target="_blank" rel="noopener noreferrer">live ↗</a>');
        if (p.source) out.push('<a href="' + esc(p.source) + '" target="_blank" rel="noopener noreferrer">source ↗</a>');
        return out.join(' ');
    }
    function filtered() {
        var q = state.query.trim().toLowerCase();
        if (!q) return state.data;
        return state.data.filter(function (p) {
            return (p.title + ' ' + (p.subtitle || '') + ' ' + p.description + ' ' + tags(p).join(' ')).toLowerCase().indexOf(q) !== -1;
        });
    }
    function empty() {
        return '<p class="ps-empty">No projects match <code>' + esc(state.query) + '</code>.</p>';
    }

    /* ---------- renderers: one per style, same data ---------- */
    var R = {
        ls: function (list) {
            var rows = list.map(function (p, i) {
                return '<div class="ls-row' + (i === 0 ? ' sel' : '') + '" tabindex="0" data-live="' + esc(p.live || '') + '">' +
                    '<span class="ls-name">' + esc(p.title) + '</span>' +
                    '<span class="ls-sub">' + esc(p.subtitle || '') + '</span>' +
                    '<span class="ls-stack">' + esc(tags(p).slice(0, 3).join(' · ')) + (tags(p).length > 3 ? ' …' : '') + '</span>' +
                    '<span class="ls-links">' + links(p) + '</span></div>';
            }).join('');
            return '<section class="tpl tpl-ls" aria-label="ls style">' +
                '<p class="tpl-head">user@brianfu.me:~$ ls -la ~/projects <span class="tpl-count">' + list.length + ' entries</span></p>' +
                '<div class="ls-table" role="listbox" aria-label="Projects">' + rows + '</div>' +
                '<p class="tpl-foot"><kbd>↑</kbd> <kbd>↓</kbd> move · <kbd>Enter</kbd> open live · <kbd>Tab</kbd> to links</p></section>';
        },
        grid: function (list) {
            var cards = list.map(function (p) {
                return '<article class="g-card">' +
                    (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">' : '') +
                    '<div class="g-body"><h3>' + esc(p.title) + '</h3>' +
                    (p.subtitle ? '<p class="g-sub">' + esc(p.subtitle) + '</p>' : '') +
                    '<p>' + esc(p.description) + '</p>' +
                    (tags(p).length ? '<p class="g-tags">' + tags(p).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>' : '') +
                    '<p class="g-links">' + links(p) + '</p></div></article>';
            }).join('');
            return '<section class="tpl tpl-grid" aria-label="grid style"><p class="tpl-head">projects <span class="tpl-count">' + list.length + ' entries</span></p>' +
                '<div class="g-grid">' + cards + '</div></section>';
        },
        find: function (list) {
            var rows = list.map(function (p) {
                return '<details class="f-row"><summary>' +
                    '<span class="f-icon" aria-hidden="true">▸</span>' +
                    '<span class="f-name">' + esc(p.title) + '</span>' +
                    '<span class="f-sub">' + esc(p.subtitle || '') + '</span>' +
                    '<span class="f-tags">' + esc(tags(p).slice(0, 2).join(' · ')) + '</span></summary>' +
                    '<div class="f-detail"><p>' + esc(p.description) + '</p>' +
                    (tags(p).length ? '<p class="f-tagline">' + esc(tags(p).join(' · ')) + '</p>' : '') +
                    '<p>' + links(p) + '</p></div></details>';
            }).join('');
            return '<section class="tpl tpl-find" aria-label="find style">' +
                '<p class="tpl-head">user@brianfu.me:~$ find ~/projects -type d <span class="tpl-count">' + list.length + ' entries</span></p>' +
                '<p class="f-crumb">~/projects <span aria-hidden="true">/</span> <span class="f-crumb-here">all</span></p>' +
                '<div class="f-list">' + rows + '</div></section>';
        },
        man: function (list) {
            if (!list.length) return '';
            var f = list[0], rest = list.slice(1);
            var hero = '<article class="m-hero">' +
                (f.image ? '<img src="' + esc(f.image) + '" alt="' + esc(f.title) + '">' : '') +
                '<div class="m-hero-body"><p class="m-kicker">featured · ' + esc(f.subtitle || '') + '</p>' +
                '<h3>' + esc(f.title) + '</h3><p>' + esc(f.description) + '</p>' +
                '<p class="m-tags">' + tags(f).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>' +
                '<p>' + links(f) + '</p></div></article>';
            var idx = rest.map(function (p, i) {
                return '<li><a href="' + esc(p.live || p.source || '#') + '" target="_blank" rel="noopener noreferrer">' +
                    '<span class="m-num">' + String(i + 2).padStart(2, '0') + '</span>' +
                    '<span class="m-title">' + esc(p.title) + '</span>' +
                    '<span class="m-sub">' + esc(p.subtitle || '') + '</span></a></li>';
            }).join('');
            return '<section class="tpl tpl-man" aria-label="man style">' + hero +
                '<h4 class="m-index-head">also in this manual</h4><ol class="m-index">' + idx + '</ol></section>';
        },
        log: function (list) {
            var rows = list.map(function (p, i) {
                return '<article class="l-entry">' +
                    '<p class="l-meta"><span class="l-ts">[' + String(i + 1).padStart(2, '0') + ']</span> ' +
                    '<span class="l-cmd">projects --show ' + esc(p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')) + '</span></p>' +
                    '<h3>' + esc(p.title) + ' <span class="l-sub">' + esc(p.subtitle || '') + '</span></h3>' +
                    '<p>' + esc(p.description) + '</p>' +
                    (tags(p).length ? '<p class="l-tags"># ' + esc(tags(p).join('  # ')) + '</p>' : '') +
                    '<p>' + links(p) + '</p></article>';
            }).join('');
            return '<section class="tpl tpl-log" aria-label="log style">' +
                '<p class="tpl-head">user@brianfu.me:~$ cat ~/projects/projects.log <span class="tpl-count">' + list.length + ' entries</span></p>' +
                '<div class="l-list">' + rows + '</div></section>';
        },
        tmux: function (list) {
            var panes = list.map(function (p, i) {
                return '<article class="t-pane' + (i === 0 ? ' active' : '') + '">' +
                    '<p class="t-pane-head"><span class="t-dot" aria-hidden="true">' + (i === 0 ? '●' : '○') + '</span> ' +
                    esc(p.title) + ' <span class="t-pane-num">pane ' + (i + 1) + '</span></p>' +
                    (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">' : '') +
                    '<p class="t-sub">' + esc(p.subtitle || '') + '</p>' +
                    '<p>' + esc(p.description) + '</p>' +
                    '<p class="t-links">' + links(p) + '</p></article>';
            }).join('');
            return '<section class="tpl tpl-tmux" aria-label="tmux style">' +
                '<p class="t-status"><span>projects</span><span class="t-status-mid">0:projects*  1:archive</span><span>14:32</span></p>' +
                '<div class="t-grid">' + panes + '</div>' +
                '<p class="tpl-foot"><kbd>Ctrl</kbd>+<kbd>b</kbd> <kbd>n</kbd> next pane · <kbd>Ctrl</kbd>+<kbd>b</kbd> <kbd>d</kbd> detach</p></section>';
        }
    };

    function render() {
        var list = filtered();
        var ids = state.showAll ? STYLES.map(function (s) { return s.id; }) : [state.style];
        if (!list.length) { stage.innerHTML = empty(); return; }
        stage.innerHTML = ids.map(function (id) {
            return '<div class="ps-sample"><h2 class="ps-sample-head">' + esc(id) +
                ' <span class="ps-blurb">' + esc(STYLES.filter(function (s) { return s.id === id; })[0].blurb) + '</span></h2>' +
                R[id](list) + '</div>';
        }).join('');
        document.getElementById('ps-active-name').textContent = state.showAll ? 'all' : state.style;
    }

    function buildTabs() {
        tabsEl.innerHTML = STYLES.map(function (s) {
            return '<button type="button" role="tab" data-style="' + s.id + '" aria-pressed="' + (state.style === s.id) + '">' + esc(s.label) + '</button>';
        }).join('');
    }
    buildTabs();
    tabsEl.addEventListener('click', function (e) {
        var b = e.target.closest('[data-style]');
        if (!b) return;
        state.style = b.getAttribute('data-style');
        state.showAll = false;
        document.getElementById('ps-all').setAttribute('aria-pressed', 'false');
        buildTabs(); render();
    });
    document.getElementById('ps-all').addEventListener('click', function () {
        state.showAll = !state.showAll;
        this.setAttribute('aria-pressed', String(state.showAll));
        render();
    });
    document.getElementById('ps-phone').addEventListener('click', function () {
        var on = document.querySelector('.ps-shell').classList.toggle('phone');
        this.setAttribute('aria-pressed', String(on));
    });
    document.getElementById('ps-filter').addEventListener('input', function () {
        state.query = this.value; render();
    });

    /* ls keyboard navigation: arrows move .sel, Enter opens live */
    stage.addEventListener('keydown', function (e) {
        var row = e.target.closest ? e.target.closest('.ls-row') : null;
        if (!row) return;
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            var rows = Array.prototype.slice.call(stage.querySelectorAll('.ls-row'));
            var i = rows.indexOf(row) + (e.key === 'ArrowDown' ? 1 : -1);
            if (rows[i]) {
                rows.forEach(function (r) { r.classList.remove('sel'); r.removeAttribute('tabindex'); });
                rows[i].classList.add('sel'); rows[i].setAttribute('tabindex', '0'); rows[i].focus();
            }
        } else if (e.key === 'Enter' && row.getAttribute('data-live')) {
            window.open(row.getAttribute('data-live'), '_blank', 'noopener');
        }
    });
    stage.addEventListener('click', function (e) {
        var row = e.target.closest ? e.target.closest('.ls-row') : null;
        if (row && !e.target.closest('a')) {
            stage.querySelectorAll('.ls-row').forEach(function (r) { r.classList.remove('sel'); });
            row.classList.add('sel');
        }
    });

    fetch('projects.json').then(function (r) { return r.json(); })
        .then(function (d) { state.data = (d.projects || []).filter(function (p) { return p.title && p.description; }); render(); })
        .catch(function () { stage.innerHTML = '<p class="ps-empty">Could not load projects.json</p>'; });
})();