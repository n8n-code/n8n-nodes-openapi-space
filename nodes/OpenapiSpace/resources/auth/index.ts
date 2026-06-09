import type { INodeProperties } from 'n8n-workflow';

export const authDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Auth"
					]
				}
			},
			"options": [
				{
					"name": "Logout",
					"value": "Logout",
					"action": "Log out from OpenAPI space",
					"description": "Log out from OpenAPI space",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/auth/logout"
						}
					}
				},
				{
					"name": "Ping",
					"value": "Ping",
					"action": "Check whether or not you are authenticated",
					"description": "Check whether or not you are authenticated",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/auth/ping"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /auth/logout",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Auth"
					],
					"operation": [
						"Logout"
					]
				}
			}
		},
		{
			"displayName": "POST /auth/ping",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Auth"
					],
					"operation": [
						"Ping"
					]
				}
			}
		},
];
