export default function decorate(block) {
  [...block.children].forEach((row) => {
    row.classList.add('stat-highlights-item');
    const [number, label] = row.children;
    if (number) number.classList.add('stat-highlights-number');
    if (label) label.classList.add('stat-highlights-label');
  });
}
