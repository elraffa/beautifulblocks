/**
 * Custom SVG icon for Gradient Text block
 */
export default (
	<svg
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<defs>
			<linearGradient id="gradientIcon" x1="0%" y1="0%" x2="100%" y2="100%">
				<stop offset="0%" style={{ stopColor: '#667eea', stopOpacity: 1 }} />
				<stop offset="50%" style={{ stopColor: '#764ba2', stopOpacity: 1 }} />
				<stop offset="100%" style={{ stopColor: '#f093fb', stopOpacity: 1 }} />
			</linearGradient>
		</defs>
		<path
			d="M4 6h16M4 12h16M4 18h12"
			stroke="url(#gradientIcon)"
			strokeWidth="2.5"
			strokeLinecap="round"
		/>
		<circle cx="19" cy="18" r="2" fill="url(#gradientIcon)" />
	</svg>
);
