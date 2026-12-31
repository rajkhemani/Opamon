import {makeScene2D, Txt} from '@motion-canvas/2d';
import {createRef} from '@motion-canvas/core';
export default makeScene2D(function* (view) { const title=createRef<Txt>(); view.add(<Txt ref={title} text='LUXOR9' fill='white' />); yield* title().scale(1.2, 1); });
