import {addClass} from '@/common/utils/common'

export class TextOutput {
    constructor(maxLines = null) {
        this.element = document.createElement('code')
        addClass(this.element, 'text-output')

        this.maxLines = maxLines
        this.linesCount = 0
        this.truncated = false
    }

    clear() {
        this.element.innerHTML = ''
        this.linesCount = 0
        this.truncated = false
    }

    write(text) {
        this.element.appendChild(document.createTextNode(text))

        if (this.maxLines === null) {
            return
        }

        this.linesCount += countLines(text)

        while ((this.linesCount > this.maxLines) && (this.element.childNodes.length > 1)) {
            const removed = this.element.removeChild(this.element.firstChild)
            this.linesCount -= countLines(removed.textContent)
            this.truncated = true
        }
    }

    removeInlineImage(outputPath) {
    }

    setInlineImage(outputPath, downloadUrl) {
        console.log('WARNING! inline images are not supported for text output')
    }
}

function countLines(text) {
    return text.split('\n').length - 1
}