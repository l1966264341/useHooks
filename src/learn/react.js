// v-dom
const React = {
	createElement(type,props,...children) {
		return{
			type,
			props:{
				...props,
				children:children.map(child=>{
					// 如果是对象返回child
					// 否则返回React.createTextChild(child)
					if(typeof child === 'object'){
						return child
					} else {
						return React.createTextChild(child)
					}
				}) 
			},
			
		}
	},

	createTextChild(text) {
		return {
			type:'TEXT_ELEMENT',
			props:{
				nodeValue:text,
				children:[]
			}
		}
	}
}

const vdom = React.createElement('div',{id:'app'},React.createElement('span',null,'hello react'))
console.log(vdom,111)