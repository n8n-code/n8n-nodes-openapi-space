import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { authDescription } from './resources/auth';

export class OpenapiSpace implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'openapi-space',
		name: 'N8nDevOpenapiSpace',
		icon: { light: 'file:./openapi-space.png', dark: 'file:./openapi-space.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'The API for OpenAPI space.',
		defaults: { name: 'openapi-space' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevOpenapiSpaceApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Auth",
					"value": "Auth",
					"description": "Operations for authentication"
				}
			],
			"default": ""
		},
		...authDescription
		],
	};
}
