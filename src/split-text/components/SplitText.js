/**
 * SplitText Component
 * CSS-based split text animation (no GSAP license required)
 */
import { useEffect, useRef } from 'react';

export default function SplitText({
	children,
	className = '',
	splitType = 'chars', // 'chars', 'words', or 'lines'
	animationType = 'fadeUp', // 'fadeUp', 'fadeIn', 'slideUp', 'scale', 'rotate'
	delay = 50, // delay between each character/word in ms
	duration = 600, // animation duration in ms
	stagger = true
}) {
	const ref = useRef(null);

	useEffect(() => {
		if (!ref.current || !children) return;

		const text = typeof children === 'string' ? children : ref.current.textContent;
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
				// Add space after word (except last)
				if (index < elements.length - 1) {
					const space = document.createTextNode(' ');
					span.appendChild(space);
				}
			} else {
				span.textContent = element;
			}

			return span;
		});

		// Clear and append
		ref.current.innerHTML = '';
		wrappedElements.forEach(el => ref.current.appendChild(el));

		// Trigger animation
		requestAnimationFrame(() => {
			if (ref.current) {
				ref.current.classList.add('split-animated');
			}
		});

	}, [children, splitType, animationType, delay, duration, stagger]);

	return (
		<div ref={ref} className={`split-text-container ${className}`}>
			{children}
		</div>
	);
}
