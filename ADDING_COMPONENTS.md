# Adding components

Add one object to the `components` array in `src/registry/components.ts`. Use an existing category and a unique ID. The icon is SVG path data in a 24 × 24 viewBox.

```ts
{
  id: 'example-broker',
  label: 'Example broker',
  category: 'Messaging',
  icon: icons.queue,
  techOptions: ['Option A', 'Option B'],
  defaults: { replicas: 1 },
  info: {
    summary: 'Transfers messages between producers and consumers.',
    useWhen: 'Producers and consumers need independent processing.',
    avoidWhen: 'A direct synchronous call is sufficient.',
    tradeOffs: ['Delivery can be delayed.', 'Consumers need retry handling.']
  }
}
```

The generic palette, search, canvas renderer, inspector, reference panel, and file operations consume the registry. No other edits are required. Custom components can also be created from the palette and are embedded in diagram files.
