(function () {
    'use strict';
    var STYLES = [
        { id: 'split', label: 'split', blurb: 'Master-detail — hover previews, click pins' },
        { id: 'cards', label: 'cards', blurb: 'Image cards — 16:9, sans' },
        { id: 'list', label: 'list', blurb: 'Image-free, approachable rows' },
        { id: 'featured', label: 'featured', blurb: 'Hero + More projects index' },
        { id: 'timeline', label: 'timeline', blurb: 'Numbered vertical timeline, image-free' },
        { id: 'panes', label: 'panes', blurb: 'Two-column panes, image-free' }
    ];
    var state = { style: 'split', showAll: false, query: '', data: [] };
    var stage = document.getElementById('ps-stage');
    var tabsEl = document.getElementById('ps-tabs');

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function tags(p) { return p.tags || p.stack || []; }
    function imgSrc(p) { return p.id ? 'assets/images/projects/' + p.id + '.webp' : (p.image || ''); }
    function links(p) {
        var out = [];
        if (p.live) out.push('<a href="' + esc(p.live) + '" target="_blank" rel="noopener noreferrer">live ↗</a>');
        if (p.source) out.push('<a href="' + esc(p.source) + '" target="_blank" rel="noopener noreferrer">source ↗</a>');
        return out.join(' ');
    }
    function webp(p){ return 'assets/images/projects/' + (p.id||'') + '.webp'; }
    function splitLinks(p){ var o=''; if(p.live) o+='<a href="'+esc(p.live)+'" target="_blank" rel="noopener noreferrer">Live ↗</a>'; if(p.source) o+='<a class="src" href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">Source ↗</a>'; return o; }
    function detailHTML(p){ return (p.id?'<img src="'+esc(webp(p))+'" onerror="this.onerror=null;this.src=\''+esc(p.image||'')+'\'" alt="'+esc(p.title)+'">':'')+'<div class="sp-detail-body sp-sans"><h3>'+esc(p.title)+'</h3>'+(p.subtitle?'<p class="sp-sub">'+esc(p.subtitle)+'</p>':'')+'<p>'+esc(p.description)+'</p>'+(tags(p).length?'<p class="sp-tags">'+esc(tags(p).join(' · '))+'</p>':'')+'<p class="sp-btns">'+splitLinks(p)+'</p></div>'; }
    function webp(p){ return 'assets/images/projects/' + (p.id||'') + '.webp'; }
    function splitLinks(p){ var o=''; if(p.live) o+='<a href="'+esc(p.live)+'" target="_blank" rel="noopener noreferrer">Live ↗</a>'; if(p.source) o+='<a class="src" href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">Source ↗</a>'; return o; }
    function detailHTML(p){ return (p.id?'<img src="'+esc(webp(p))+'" onerror="this.onerror=null;this.src=\''+esc(p.image||'')+'\'" alt="'+esc(p.title)+'">':'')+'<div class="sp-detail-body sp-sans"><h3>'+esc(p.title)+'</h3>'+(p.subtitle?'<p class="sp-sub">'+esc(p.subtitle)+'</p>':'')+'<p>'+esc(p.description)+'</p>'+(tags(p).length?'<p class="sp-tags">'+esc(tags(p).join(' · '))+'</p>':'')+'<p class="sp-btns">'+splitLinks(p)+'</p></div>'; }
    function webp(p){ return 'assets/images/projects/' + (p.id||'') + '.webp'; }
    function splitLinks(p){ var o=''; if(p.live) o+='<a href="'+esc(p.live)+'" target="_blank" rel="noopener noreferrer">Live ↗</a>'; if(p.source) o+='<a class="src" href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">Source ↗</a>'; return o; }
    function detailHTML(p){ return (p.id?'<img src="'+esc(webp(p))+'" onerror="this.onerror=null;this.src=\''+esc(p.image||'')+'\'" alt="'+esc(p.title)+'">':'')+'<div class="sp-detail-body sp-sans"><h3>'+esc(p.title)+'</h3>'+(p.subtitle?'<p class="sp-sub">'+esc(p.subtitle)+'</p>':'')+'<p>'+esc(p.description)+'</p>'+(tags(p).length?'<p class="sp-tags">'+esc(tags(p).join(' · '))+'</p>':'')+'<p class="sp-btns">'+splitLinks(p)+'</p></div>'; }
    function webp(p){ return 'assets/images/projects/' + (p.id||'') + '.webp'; }
    function splitLinks(p){ var o=''; if(p.live) o+='<a href="'+esc(p.live)+'" target="_blank" rel="noopener noreferrer">Live ↗</a>'; if(p.source) o+='<a class="src" href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">Source ↗</a>'; return o; }
    function detailHTML(p){ return (p.id?'<img src="'+esc(webp(p))+'" onerror="this.onerror=null;this.src=\''+esc(p.image||'')+'\'" alt="'+esc(p.title)+'">':'')+'<div class="sp-detail-body sp-sans"><h3>'+esc(p.title)+'</h3>'+(p.subtitle?'<p class="sp-sub">'+esc(p.subtitle)+'</p>':'')+'<p>'+esc(p.description)+'</p>'+(tags(p).length?'<p class="sp-tags">'+esc(tags(p).join(' · '))+'</p>':'')+'<p class="sp-btns">'+splitLinks(p)+'</p></div>'; }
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
        split: function (list) {
            var rows = list.map(function (p, i) {
                return '<button type="button" class="sp-row sp-sans' + (i===0?' sel':'') + '" data-idx="'+i+'" data-live="'+esc(p.live||'')+'" aria-pressed="'+(i===0)+'">' +
                    '<h3>'+esc(p.title)+'</h3>' + (p.subtitle?'<span class="sp-sub">'+esc(p.subtitle)+'</span>':'') +
                    '<span class="sp-tags">'+esc(tags(p).slice(0,2).join(' · '))+'</span></button>';
            }).join('');
            var preloads = list.filter(function(p){return p.id;}).map(function(p){return '<link rel="preload" as="image" href="'+esc(webp(p))+'">';}).join('');
            return '<section class="tpl tpl-split" aria-label="split style">'+preloads+'<p class="tpl-head">Projects <span class="tpl-count">'+list.length+' projects</span></p><div class="sp-wrap"><div class="sp-list" role="listbox" aria-label="Projects">'+rows+'</div><aside class="sp-detail" aria-live="polite" data-detail>'+detailHTML(list[0])+'</aside></div><p class="tpl-foot"><kbd>↑</kbd> <kbd>↓</kbd> move · <kbd>Enter</kbd> open live · hover previews, click pins</p></section>';
        },
        grid: function (list) {
            var cards = list.map(function (p) {
                var src = imgSrc(p);
                return '<article class="c-card">' +
                    (src ? '<div class="c-media"><img src="' + esc(src) + '" alt="' + esc(p.title) + '" loading="eager" decoding="async">' +
                        '<div class="c-overlay"><h3>' + esc(p.title) + '</h3>' +
                        (p.subtitle ? '<p class="c-sub">' + esc(p.subtitle) + '</p>' : '') + '</div></div>' : '') +
                    '<div class="c-body"><p>' + esc(p.description) + '</p>' +
                    (tags(p).length ? '<p class="c-tags">' + tags(p).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>' : '') +
                    '<p class="c-links">' + links(p) + '</p></div></article>';
            }).join('');
            return '<section class="tpl tpl-cards" aria-label="cards style">' +
                '<div class="c-grid">' + cards + '</div></section>';
        },
        list: function (list) {
            var rows = list.map(function (p) {
                var btns=''; if(p.live) btns+='<a class="live" href="'+esc(p.live)+'" target="_blank" rel="noopener noreferrer">View live ↗</a>'; if(p.source) btns+='<a href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">View source ↗</a>';
                return '<article class="li-row"><h3>'+esc(p.title)+'</h3>'+(p.subtitle?'<p class="li-sub">'+esc(p.subtitle)+'</p>':'')+'<p>'+esc(p.description)+'</p>'+(tags(p).length?'<p class="li-tags">'+esc(tags(p).join(' · '))+'</p>':'')+'<p class="li-btns">'+btns+'</p></article>';
            }).join('');
            return '<section class="tpl tpl-list" aria-label="list style"><p class="tpl-head">Projects <span class="tpl-count">'+list.length+' projects</span></p><div class="li-list">'+rows+'</div></section>';
        },
        man: function (list) {
            if (!list.length) return '';
            var f = list[0], rest = list.slice(1), src = imgSrc(f);
            var hero = '<article class="feat-hero">' +
                (src ? '<div class="feat-media"><img src="' + esc(src) + '" alt="' + esc(f.title) + '" loading="eager" decoding="async">' +
                    '<div class="feat-overlay"><h3>' + esc(f.title) + '</h3>' +
                    (f.subtitle ? '<p class="feat-sub">' + esc(f.subtitle) + '</p>' : '') + '</div></div>' : '') +
                '<div class="feat-body"><p class="feat-kicker">Featured project</p>' +
                '<p>' + esc(f.description) + '</p>' +
                (tags(f).length ? '<p class="feat-tags">' + tags(f).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p>' : '') +
                '<p class="feat-links">' + links(f) + '</p></div></article>';
            var idx = rest.map(function (p) {
                return '<li><a href="' + esc(p.live || p.source || '#') + '" target="_blank" rel="noopener noreferrer">' +
                    '<span class="feat-title">' + esc(p.title) + '</span>' +
                    (p.subtitle ? '<span class="feat-idx-sub">' + esc(p.subtitle) + '</span>' : '') + '</a></li>';
            }).join('');
            return '<section class="tpl feat" aria-label="featured style">' + hero +
                (rest.length ? '<h4 class="feat-index-head">More projects</h4><ul class="feat-index">' + idx + '</ul>' : '') + '</section>';
        },
        timeline: function (list) {
            var rows = list.map(function (p, i) {
                var href = p.live || p.source || '#';
                return '<li class="tl-entry" data-num="' + (i + 1) + '">' +
                    '<h3><a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(p.title) + '</a></h3>' +
                    (p.subtitle ? '<p class="tl-sub">' + esc(p.subtitle) + '</p>' : '') +
                    '<p>' + esc(p.description) + '</p>' +
                    (tags(p).length ? '<ul class="tl-tags">' + tags(p).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
                    '<p class="tl-links">' + links(p) + '</p></li>';
            }).join('');
            return '<section class="tpl tpl-timeline" aria-label="timeline style">' +
                '<p class="tpl-head">Projects, in order <span class="tpl-count">' + list.length + ' entries</span></p>' +
                '<ol class="tl-list">' + rows + '</ol></section>';
        },
        panes: function (list) {
            var panes = list.map(function (p, i) {
                var href = p.live || p.source || '#';
                return '<article class="pn-pane' + (i === 0 ? ' sel' : '') + '">' +
                    '<h3><a href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(p.title) + '</a></h3>' +
                    (p.subtitle ? '<p class="pn-sub">' + esc(p.subtitle) + '</p>' : '') +
                    '<p>' + esc(p.description) + '</p>' +
                    (tags(p).length ? '<ul class="pn-tags">' + tags(p).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
                    '<p class="pn-links">' + links(p) + '</p></article>';
            }).join('');
            return '<section class="tpl tpl-panes" aria-label="panes style">' +
                '<p class="pn-status"><b>All projects</b><span>· ' + list.length + '</span></p>' +
                '<div class="pn-grid">' + panes + '</div></section>';
        }
    };

    function render() {
        var list = filtered(); state._split = list; state._split = list; state._split = list; state._split = list;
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

    function spSelect(root, idx, pin){ var rows=Array.prototype.slice.call(root.querySelectorAll('.sp-row')); if(!rows[idx]) return; rows.forEach(function(r,i){ r.classList.toggle('sel', i===idx); r.setAttribute('aria-pressed', String(i===idx)); }); var d=root.querySelector('[data-detail]'); if(d) d.innerHTML=detailHTML(state._split[idx]); if(pin) root._pinned=idx; }
    stage.addEventListener('mouseover', function(e){ var row=e.target.closest?e.target.closest('.sp-row'):null; if(!row) return; spSelect(row.closest('.tpl-split'), +row.getAttribute('data-idx'), false); });
    stage.addEventListener('mouseleave', function(e){ var root=e.target.closest?e.target.closest('.tpl-split'):null; if(root && typeof root._pinned==='number') spSelect(root, root._pinned, false); }, true);
    stage.addEventListener('keydown', function(e){ var row=e.target.closest?e.target.closest('.sp-row'):null; if(!row) return; var root=row.closest('.tpl-split'); var rows=Array.prototype.slice.call(root.querySelectorAll('.sp-row')); var i=rows.indexOf(row); if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); var n=i+(e.key==='ArrowDown'?1:-1); if(rows[n]){ spSelect(root,n,true); rows[n].focus(); } } else if(e.key==='Enter' && row.getAttribute('data-live')){ window.open(row.getAttribute('data-live'),'_blank','noopener'); } });
    stage.addEventListener('click', function(e){ var row=e.target.closest?e.target.closest('.sp-row'):null; if(row && !e.target.closest('a')) spSelect(row.closest('.tpl-split'), +row.getAttribute('data-idx'), true); });

    fetch('projects.json').then(function (r) { return r.json(); })
        .then(function (d) { state.data = (d.projects || []).filter(function (p) { return p.title && p.description; }); render(); })
        .catch(function () { stage.innerHTML = '<p class="ps-empty">Could not load projects.json</p>'; });
})();