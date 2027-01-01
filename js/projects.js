var Projects = Projects || function (output_, args) {
    // Render from projects.json (single source of truth), complete entries only:
    // never render placeholder/TODO entries, nor anything under _drafts.
    // Plain `projects` shows all complete entries; `projects --archive` shows archived-only.
    function esc(s) {
        return String(s || '').replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    function hasTodo(v) {
        if (typeof v === 'string') return v.indexOf('TODO') !== -1 || v.indexOf('placeholder') !== -1;
        if (Array.isArray(v)) return v.some(hasTodo);
        return false;
    }
    function isComplete(p) {
        if (!p || p.status === 'placeholder' || p.status === 'TODO') return false;
        if (['live', 'wip', 'archived'].indexOf(p.status) === -1) return false;
        if (!p.title || !p.description) return false;
        if (hasTodo(p.title) || hasTodo(p.description) || hasTodo(p.subtitle) || hasTodo(p.tags) || hasTodo(p.stack) || hasTodo(p.live) || hasTodo(p.source) || hasTodo(p.image)) return false;
        return true;
    }
    function tile(p) {
        var tags = p.tags || p.stack || [];
        var links = '';
        if (p.live) links += '<a href="' + esc(p.live) + '" target="_blank" rel="noopener noreferrer">Live</a>';
        if (p.source) links += '<a href="' + esc(p.source) + '" target="_blank" rel="noopener noreferrer">GitHub</a>';
        return '<article class="project-tile">' +
            (p.image ? '<img class="project-image" src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy" />' : '') +
            '<div class="tile-body">' +
            '<h3 class="tile-title">' + esc(p.title) + '</h3>' +
            (p.subtitle ? '<div class="tile-subtitle">' + esc(p.subtitle) + '</div>' : '') +
            '<p class="tile-desc">' + esc(p.description) + '</p>' +
            (tags.length ? '<div class="tile-tags">' + tags.map(function (t) { return '<span class="tile-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
            (links ? '<div class="tile-footer"><span class="footer-label">View:</span>' + links + '</div>' : '') +
            '</div></article>';
    }
    fetch('projects.json').then(function (r) { return r.json(); })
        .then(function (data) {
            var showArchive = Array.isArray(args) && args.indexOf('--archive') !== -1;
            var complete = (data.projects || []).filter(isComplete);
            var shown = showArchive ? complete.filter(function (p) { return p.status === 'archived'; }) : complete;
            var html = '';
            if (showArchive) html += '<h3 class="archive-heading">Archived projects</h3>';
            if (shown.length) html += '<div class="projects-grid">' + shown.map(tile).join('') + '</div>';
            if (html) {
                output_.insertAdjacentHTML('beforeEnd', html);
                if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, document.body ? document.body.scrollHeight : 0);
            }
        })
        .catch(function () {
            // Fallback: legacy static fragment if JSON fetch fails.
            $.ajax({ url: 'html/projects.html', success: function (d) { output_.insertAdjacentHTML('beforeEnd', d); if (typeof buttonify === 'function') buttonify(); if (typeof window !== 'undefined' && window.scrollTo) window.scrollTo(0, document.body ? document.body.scrollHeight : 0); } });
        });
};