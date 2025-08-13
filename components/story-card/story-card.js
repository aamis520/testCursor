Component({
  properties: {
    image: { type: String, value: '' },
    text: { type: String, value: '' }
  },
  methods: {
    onTap() { this.triggerEvent('tap'); }
  }
});