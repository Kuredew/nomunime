<script lang="ts">
	let { children, class: klass = '' } = $props();
</script>

<div class="flex flex-col px-4 md:px-6 lg:px-8 {klass} w-full">
	{@render children()}
</div>
