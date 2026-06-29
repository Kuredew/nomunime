<script lang="ts">
	let { data } = $props();
</script>

<img
	src={data.animeDetail.imageUrl}
	alt={data.animeDetail.name}
	class="aspect-video w-full rounded-xl object-cover"
/>
