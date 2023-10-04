<script>
	import moment from "moment";

	const entries = Object.entries(
		import.meta.glob("$content/*.svx", { eager: true })
	).sort((a, b) => {
		return moment(a[1].metadata.date) - moment(b[1].metadata.date);
	});

	const currentDate = new Date();

	// Past Entries
	const past_entries = entries
		.filter(([ePath, entry]) => moment(entry.metadata.date) < currentDate)
		.reverse();

	// Next Entries
	const next_entries = entries.filter(
		([ePath, entry]) => moment(entry.metadata.date) >= currentDate
	);

	// Eventually remove the first entry from next_entries for spotlight
	const upcoming = next_entries.length > 0 ? next_entries[0] : undefined;
	if (upcoming !== undefined) next_entries.shift();

	function getEntryUrl(ePath) {
		return ePath.replace("/src/content", "").replace("index.svx", "");
	}

	function getPortrait(ePath, entry) {
		return entry.metadata.portrait || "/default.jpg";
	}

	function buildEntry(ePath, entry) {
		return `
		<div class="p-4 text-gray-900">
			<div class="flex flex-col">
				<div>
					<img src=${getPortrait(
						ePath,
						entry
					)} class="w-48 h-48 object-cover object-top rounded-lg mb-4" />
				</div>
				<div>
					<span class="title-font font-semibold">
						${entry.metadata.author}
					</span></br>
					<span class="title-font italic">
						${entry.metadata.title}
					</span></br>
					<span>
						<span class="emoji">🗓</span> ${moment(entry.metadata.date).format(
							"DD/MM/YYYY HH:mm"
						)}
					</span></br>
					<span>
						<span class="emoji">📍</span> ${entry.metadata.place}
					</span>
				</div>
			</div>
		</div>`;
	}

	function formatTags(tags) {
		let tags_html = "";
		for (let tag of tags) {
			tags_html += `<span class="text-yellow-600">${tag}</span> `;
		}
		return tags_html;
	}

	function abstract(entry) {
		if (entry.metadata.abstract !== undefined) {
			return `<p>${entry.metadata.abstract}</p>`;
		}
	}

	function spotlight(ePath, entry) {
		return `
		<div class="ml-4 gap-2 lg:gap-20 flex flex-row flex-wrap">
			<div class="flex flex-col justify-center gap-2">
				<div>
					<div class="w-96 h-80 relative">
						<div class="absolute top-0 left-0 w-64 h-64 border-4 border-black"></div>
						<div class="absolute top-16 left-16 w-64 h-64 border-4 border-black"></div>
						<div class="absolute top-8 left-8 w-64 h-64 bg-green-500 border-4 border-black">
										<img src=${getPortrait(
											ePath,
											entry
										)} class="m-0 w-full h-full object-cover object-center" /></div>
					</div>
				</div>
			</div>
			<div class="mt-6 md:max-w-lg max-w-xs">
				<span class="title-font font-bold text-3xl">
					${entry.metadata.author}
				</span></br>
				<!--<span class="text-gray-500 text-xs tracking-widest mt-0.5 uppercase">
					${entry.metadata.role}
				</span></br>-->
				<span class="title-font italic text-xl">
					${entry.metadata.title}
				</span></br>
				<p class="mt-1 text-md title">
					${formatTags(entry.metadata.tags)}
				</p>
				${abstract(entry)}
				<div class="mt-6">
					<div class="title-font gap-2 justify-end text-gray-900">
						<div>
							<span class="emoji">🗓</span> ${moment(entry.metadata.date).format(
								"dddd, MMMM Do"
							)}
						</div>
						<div>
							<span class="emoji">⏰</span> ${moment(entry.metadata.date).format("HH:mm")}
						</div>
						<div>
							<span class="emoji">📍</span> ${entry.metadata.place}
						</div>
					</div>
				</div>
			</div>
		</div>
		`;
	}
</script>

<section class="body-font">
	<div class="container m-4">
		<!-- Upcoming -->
		{#if upcoming}
			<h2 class="text-gray-900 text-3xl font-bold title">Upcoming</h2>
			{@html spotlight(upcoming[0], upcoming[1])}
		{/if}

		<!-- Next Events -->
		{#if next_entries.length > 0}
			<h2 class="text-gray-900 title font-bold mb-0">Next Events</h2>
			<div
				class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2"
			>
				{#each next_entries as [ePath, entry]}
					{@html buildEntry(ePath, entry)}
				{/each}
			</div>
		{/if}

		<!-- Past Events -->
		{#if past_entries.length > 0}
			<h2 class="text-gray-900 title mb-0">Past Events</h2>
			<div
				class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2"
			>
				{#each past_entries as [ePath, entry]}
					{@html buildEntry(ePath, entry)}
				{/each}
			</div>
		{/if}
	</div>
</section>
