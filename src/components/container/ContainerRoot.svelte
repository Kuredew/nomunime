<script lang="ts">
	let { children, class: klass = '' } = $props();
</script>

<div class="container mx-auto flex {klass}">
	{@render children()}
</div>
