/**
 * Frontend JavaScript for Split Text block
 * Handles the text splitting and animation on page load
 */

document.addEventListener('DOMContentLoaded', function() {
	const blocks = document.querySelectorAll('.wp-block-beautiful-blocks-split-text');

	blocks.forEach(block => {
		const container = block.querySelector('.split-text-container');
		if (!container) return;

		const text = container.dataset.text || container.textContent;
		const splitType = block.dataset.splitType || 'chars';
		const animationType = block.dataset.animationType || 'fadeUp';
		const delay = parseInt(block.dataset.delay) || 50;
		const duration = parseInt(block.dataset.duration) || 600;
		const stagger = block.dataset.stagger === 'true' || block.dataset.stagger === true;

		let elements = [];

		// Split text based on splitType
		if (splitType === 'chars') {
			elements = text.split('');
		} else if (splitType === 'words') {
			elements = text.split(' ');
		} else if (splitType === 'lines') {
			elements = text.split('\n');
		}

		// Create wrapped elements
		const wrappedElements = elements.map((element, index) => {
			const span = document.createElement('span');
			span.className = `split-${splitType} split-${animationType}`;
			span.style.setProperty('--index', index);
			span.style.setProperty('--delay', stagger ? `${index * delay}ms` : '0ms');
			span.style.setProperty('--duration', `${duration}ms`);

			if (splitType === 'chars') {
				span.textContent = element;
				// Preserve spaces
				if (element === ' ') {
					span.innerHTML = '&nbsp;';
				}
			} else if (splitType === 'words') {
				span.textContent = element;
			} else {
				span.textContent = element;
			}

			return span;
		});

		// Clear and append
		container.innerHTML = '';
		wrappedElements.forEach(el => container.appendChild(el));

		// Trigger animation with slight delay to ensure DOM is ready
		setTimeout(() => {
			requestAnimationFrame(() => {
				container.classList.add('split-animated');
			});
		}, 100);
	});
});
