<script lang="ts">
	import { Text } from 'kampsy-ui';

	let { children, class: klass = '' } = $props();
</script>

<Text class="text-sm opacity-70 {klass}">
	{@render children()}
</Text>
