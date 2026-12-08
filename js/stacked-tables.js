// For pages with main_classes: -stacked-tables (see _sass/minima/article/_stacked-tables.scss).
// Copies each column name onto its cells, so stacked rows can show it as a label on small screens.
// Roles keep the table structure for screen readers when the CSS changes how rows display.
(function () {
  document.querySelectorAll('.main.-stacked-tables article table').forEach(function (table) {
    var headers = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) {
      return th.textContent.trim();
    });
    var rows = table.querySelectorAll('tbody tr');
    var short = true;

    table.setAttribute('role', 'table');
    table.querySelectorAll('thead, tbody').forEach(function (el) { el.setAttribute('role', 'rowgroup'); });
    table.querySelectorAll('tr').forEach(function (el) { el.setAttribute('role', 'row'); });
    table.querySelectorAll('th').forEach(function (el) { el.setAttribute('role', 'columnheader'); });

    rows.forEach(function (row) {
      Array.prototype.forEach.call(row.children, function (cell, i) {
        cell.setAttribute('role', i === 0 ? 'rowheader' : 'cell');
        if (headers.length > 2 && i > 0 && headers[i]) {
          cell.setAttribute('data-label', headers[i]);
          if (cell.textContent.trim().length > 24) short = false;
        }
      });
    });

    if (headers.length > 2 && short) table.classList.add('-compact');
  });
})();
