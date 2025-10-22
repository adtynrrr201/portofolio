from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status

def custom_exception_handler(exc, context):
    # Call REST framework's default exception handler first
    response = exception_handler(exc, context)

    # If this is a custom error or unexpected error
    if response is None:
        response = Response({
            'error': {
                'message': str(exc),
                'code': 'internal_error'
            }
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
    else:
        # Standardize the error format
        error_data = {
            'error': {
                'message': response.data['detail'] if 'detail' in response.data else str(response.data),
                'code': get_error_code(response.status_code),
                'fields': response.data if isinstance(response.data, dict) and 'detail' not in response.data else None
            }
        }
        response.data = error_data

    return response

def get_error_code(status_code):
    return {
        400: 'bad_request',
        401: 'unauthorized',
        403: 'forbidden',
        404: 'not_found',
        405: 'method_not_allowed',
        409: 'conflict',
        429: 'too_many_requests',
        500: 'internal_error',
    }.get(status_code, 'unknown_error')