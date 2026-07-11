**Input** — labelled text field for the contact form. Single-line or `multiline` textarea. Focus brings a lava-magenta ring.

```jsx
<Input label="First name" placeholder="Jane" />
<Input label="Email address" placeholder="email@janesfakedomain.net" type="email" />
<Input label="Your message" placeholder="Enter your question or message" multiline rows={4} />
```

Props: `label`, `placeholder`, `value`, `onChange`, `multiline`, `rows`, `type`.
