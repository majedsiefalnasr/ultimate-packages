// Structural Timeline style (ADR-082), ported from the @primeuix/styles 2.0.3 timeline
// module with selectors and tokens mapped to Ultimate's u- and dt() names. Shared by
// the Angular, React and Vue timeline style modules.
export const style = /*css*/ `
.u-timeline{display: flex;flex-grow: 1;flex-direction: column;direction: ltr;list-style: none;margin: 0;padding: 0;}
.u-timeline-left .u-timeline-event-opposite{text-align: right;}
.u-timeline-left .u-timeline-event-content{text-align: left;}
.u-timeline-right .u-timeline-event{flex-direction: row-reverse;}
.u-timeline-right .u-timeline-event-opposite{text-align: left;}
.u-timeline-right .u-timeline-event-content{text-align: right;}
.u-timeline-vertical.u-timeline-alternate .u-timeline-event:nth-child(even){flex-direction: row-reverse;}
.u-timeline-vertical.u-timeline-alternate .u-timeline-event:nth-child(odd) .u-timeline-event-opposite{text-align: right;}
.u-timeline-vertical.u-timeline-alternate .u-timeline-event:nth-child(odd) .u-timeline-event-content{text-align: left;}
.u-timeline-vertical.u-timeline-alternate .u-timeline-event:nth-child(even) .u-timeline-event-opposite{text-align: left;}
.u-timeline-vertical.u-timeline-alternate .u-timeline-event:nth-child(even) .u-timeline-event-content{text-align: right;}
.u-timeline-vertical .u-timeline-event-opposite, .u-timeline-vertical .u-timeline-event-content{padding: dt('timeline.vertical.event.content.padding');}
.u-timeline-vertical .u-timeline-event-connector{width: dt('timeline.event.connector.size');}
.u-timeline-event{display: flex;position: relative;min-height: dt('timeline.event.min.height');}
.u-timeline-event:last-child{min-height: 0;}
.u-timeline-event-opposite{flex: 1;}
.u-timeline-event-content{flex: 1;}
.u-timeline-event-separator{flex: 0;display: flex;align-items: center;flex-direction: column;}
.u-timeline-event-marker{display: inline-flex;align-items: center;justify-content: center;position: relative;align-self: baseline;border-width: dt('timeline.event.marker.border.width');border-style: solid;border-color: dt('timeline.event.marker.border.color');border-radius: dt('timeline.event.marker.border.radius');width: dt('timeline.event.marker.size');height: dt('timeline.event.marker.size');background: dt('timeline.event.marker.background');}
.u-timeline-event-marker::before{content: ' ';border-radius: dt('timeline.event.marker.content.border.radius');width: dt('timeline.event.marker.content.size');height: dt('timeline.event.marker.content.size');background: dt('timeline.event.marker.content.background');}
.u-timeline-event-marker::after{content: ' ';position: absolute;width: 100%;height: 100%;border-radius: dt('timeline.event.marker.border.radius');box-shadow: dt('timeline.event.marker.content.inset.shadow');}
.u-timeline-event-connector{flex-grow: 1;background: dt('timeline.event.connector.color');}
.u-timeline-horizontal{flex-direction: row;}
.u-timeline-horizontal .u-timeline-event{flex-direction: column;flex: 1;}
.u-timeline-horizontal .u-timeline-event:last-child{flex: 0;}
.u-timeline-horizontal .u-timeline-event-separator{flex-direction: row;}
.u-timeline-horizontal .u-timeline-event-connector{width: 100%;height: dt('timeline.event.connector.size');}
.u-timeline-horizontal .u-timeline-event-opposite, .u-timeline-horizontal .u-timeline-event-content{padding: dt('timeline.horizontal.event.content.padding');}
.u-timeline-horizontal.u-timeline-alternate .u-timeline-event:nth-child(even){flex-direction: column-reverse;}
.u-timeline-bottom .u-timeline-event{flex-direction: column-reverse;}
`;
