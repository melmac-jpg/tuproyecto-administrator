 /**
  * Utilities for seg component
  *
  */
 (function (factory) {
 	if (typeof define === 'function' && define.amd) {
 		// AMD. Register as an anonymous module.
 		define(['jquery', window, window.document], factory);
 	} else if (typeof module === 'object' && module.exports) {
 		// Node/CommonJS
 		if(window) {
            exports = module.exports = factory(window.jQuery, window, window.document);
 		}else if(global) {
            exports = module.exports = factory({}, this, this.document);
 		}else {
            exports = module.exports = factory({}, this, {});
        }

 	} else {
 		// Browser globals
 		window.Misc = factory(jQuery, window, window.document);
 	}
}(function( $, window, document, undefined ){
    var Misc = {
            /**
             *  Serialize form into json format
             *
             *  @param { string } name class or id of the html element to embed the loader
             *  @return { object } form into json
             *
             */
            formToJson: function( selector ){
                var o = {}, a = [];
                if( $.prototype.isPrototypeOf(selector) ){
                    a = selector.serializeArray();
                }
                else{
                    a = $(selector).serializeArray();
                }

                $.each( a, function() {
                    if ( o[ this.name ] !== undefined ) {
                        if ( ! o[this.name].push ) {
                            o[ this.name ] = [ o[ this.name ] ];
                        }

                        o[ this.name ].push( this.value || '' );

                    } else {
                        o[ this.name ] = this.value || '';
                    }
                });

                return o;

            }

           /**
             * Helps in the process of making a ajax requests
             *
             * @param { object } Options for configuring the ajax request
             * @param { object } data object to be sent
             */
        ,   ajaxHandler: function( options, data ) {

                 var result
                 ,   defaults = {
                         type: 'post'
                     ,   url: 'index.php'
                     ,   data: data
                     ,   async: false
                     ,   success: function( data ) {
                                 result = data;
                         }

                     ,   error: function ( XMLHttpRequest, textStatus, errorThrown ) {
                                 console.log( "error :" + XMLHttpRequest.responseText );
                         }
                     }

                 // Merge defaults and options
                 options = $.extend( {}, defaults, options );

                 // Do the ajax request
                 $.ajax( options );

                 // Return the response object
                 return result;

            }

            /**
            * Given an array of required fields, this function
            * checks whether the second argument have them
            */
        ,   validateEmptyFields: function( required, objectData, errors ) {


                $.each( required, function( key, value ) {

                    if ( objectData[ value ] == null || objectData[ value ] == "" ) {

                        errors.push( value );

                    }

                });

                return errors;

            }

            /**
            * Given an array of required fields, this function
            * checks whether the second argument have them
            */
        ,   validateEmptyObjectAttrs: function( _object, errors ) {

                $.each( _object, function( key, value ) {

                    if ( value == null || value == "" ) {

                        errors.push( key );

                    }

                });

                return errors;

            }

            /**
            *
            * Validate only numbers
            * @param { string } the string to validate
            *
            */
        ,   justNumbers: function( value ){

                var pattern = /^\d+$/
                ,   exp = new RegExp( pattern );


                if( typeof value == 'undefined' )
                    return false;


                return exp.test( value );

            }

            /**
            *
            * Validate only letters
            * @param { string } the string to validate
            *
            */
        ,   justLetters: function( value ){

                var pattern = /^[ñA-Za-z _]*[ñA-Za-z][ñA-Za-z _]*$/
                ,   exp = new RegExp( pattern );


                if( typeof value == 'undefined' )
                    return false;


                return exp.test( value );

            }

            /**
            * Converts latin string to anglo
            *
            * @param { string } the string to be sanitized
            * @param { bool } numbers are allowed or not
            * @param { bool } special characters are allowed or not
            * @param { bool } blank spaces are allowed or not
            * @param { string } blank spaces are allowed or not
            * @param { string } blank spaces are replaced to
            * @return { string } the string sanitized
            *
            */
        ,   latinToAnglo: function( value, allowNumbers, allowSpecial, allowSpaces, replace ){

                if( typeof replace == 'undefined' || replace == null )
                    replace = '';

                value = value.replace(/[ÀÁÂÃÄÅ]/,"A");
                value = value.replace(/[àáâãäå]/,"a");
                value = value.replace(/[ÈÉÊË]/,"E");
                value = value.replace(/[èéêë]/,"e");
                value = value.replace(/[íìîï]/,"i");
                value = value.replace(/[ÍÌÎÏ]/,"I");
                value = value.replace(/[óòôö]/,"o");
                value = value.replace(/[ÒÓÔÖ]/,"O");
                value = value.replace(/[úùûü]/,"u");
                value = value.replace(/[ÚÙÛÜ]/,"U");
                value = value.replace(/[çÇ]/,"c");
                value = value.replace(/[ñ]/,"n");
                value = value.replace(/[Ñ]/,"N");

                if( ! allowNumbers )
                    value = value.replace(/[1234567890]/g, '');

                if( ! allowSpecial )
                    value = value.replace(/[&\/\\#,+()$~%.'":*?<>{}]/g, '' );

                if( ! allowSpaces )
                    value = value.replace( /[  ]/g, replace);

                return value;
            }

            /**
            * Check whether an string is a correct email
            * @param { str } String to test
            * @return { bool }
            */
        ,   isEmail: function( string ) {

                var emailExpression = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;

                return emailExpression.test( string );
            }

            /**
            * Sets a countdown
            *
            * @param { object } arguments to set: count, limit, selector, callback
            * @return { function } the callback passed, return otherwise
            *
            */
        ,   setCountdown: function( args ){

                var counter=setInterval( reverse, 1000); //1000 will  run it every 1 second

                function reverse(){

                    args.count = args.count - 1;

                    if ( args.count <= args.limit    ) {

                        clearInterval( counter);

                        if ( args.callback !== null ) {

                            args.callback.call();
                        }

                        return;
                    }

                    $( args.selector ).text( args.count );
                }
            }

            /**
            * Sets a countdown a display the text in a HTML Object, triggers a function callback when reaches the limit
            *
            * @param { object } args with data {

                        duration: ( int ) duration in milliseconds
                    ,   interval: ( int ) interval of the count down in milliseconds
                    ,   limit: ( int ) limit until callback executes
                    ,   selector: ( string ) jQuery selector string
                    ,   callback: ( function ) function callback
                }
            *
            * @return { function } Callback function
            *
            */
        ,   humanCountDown: function( args ){

                var counter = setInterval( humanReverse, 1000)
                ,   _this = this;

                function humanReverse(){

                    args.duration = args.duration - args.interval;

                    var mom = moment( args.duration ).format( 'mm:ss' );

                    if ( args.duration < args.limit ) {

                        clearInterval( counter);

                        if ( args.callback !== null ) {

                            args.callback.call();
                        }

                        return;
                    }

                    $( args.selector ).text( mom );
                }

            }

        ,   showNotification: function( type, message, time ){

                var div = $( '<div>' ),
                    span = $( '<span>' ),
                    elmIcon = $( '<i>' );

                span.html( message );

                div.addClass('global-notification');
                div.addClass( type ); //error, success, warning, info
                div.css('display', 'none');
                div.append(elmIcon);
                div.append(span);

                $( 'body' ).append( div );
                $( '.global-notification' ).fadeIn();

                // $( '.global-notification' ).removeClass( 'error, success, warning, info' );
                // $( '.global-notification' ).addClass( type );
                // $( '.global-notification' ).text( message );
                // $( '.global-notification' ).fadeIn();

                this.closeOnClickOut( div[0], true );

                if( time != 0 ){
                    setTimeout( function(){
                        $( '.global-notification' ).fadeOut( 'normal', function(){ $(this).remove(); } );
                    }, time);

                    return;
                }
            }

            /**
            * validates if object is empty
            *
            */
        ,   isEmptyObject: function( obj ){

                // Speed up calls to hasOwnProperty
                var hasOwnProperty = Object.prototype.hasOwnProperty;

                // null and undefined are "empty"
                if (obj == null) return true;

                // Assume if it has a length property with a non-zero value
                // that that property is correct.
                if (obj.length && obj.length > 0)    return false;
                if (obj.length === 0)  return true;

                // Otherwise, does it have any properties of its own?
                // Note that this doesn't handle
                // toString and toValue enumeration bugs in IE < 9
                for (var key in obj) {
                    if (hasOwnProperty.call(obj, key)) return false;
                }

                return true;
            }

            /**
            * Hides an element when it is clicked outiside
            * @param { string } string for the jQuery selector like: ".my-class"
            * @return { null }
            */
        ,   closeOnClickOut: function( selector, remove, callback ) {

                if ( typeof remove == 'undefined' );
                        remove = false;

                $( document ).mouseup( function( e ) {

                    if ( ! $( selector ).is( ":visible" ) ) {
                        return;
                    }

                    if ( $( selector ).has( e.target ).length === 0 ) {

                        if( remove ){
                            $( selector ).fadeOut('normal', function() {
                                $( this ).remove();
                            });
                        }else{
                            $( selector ).fadeOut();
                        }
                        if ( callback != null ) {
                            callback.call();
                        }
                    }
                });

            }

            /**
            * Sets dots in numbers
            *
            * @param { numeric } the number to be changed
            * @return { string } the number with dots
            *
            */
        ,   numberDots: function( num ){

                var number = new String( num );

                var result = '';

                while( number.length > 3 ){

                 result = '.' + number.substr(number.length - 3) + result;

                 number = number.substring(0, number.length - 3);

                }

                result = number + result;

                return result;

            }

            /**
            * Clear all window intervals started previously
            *
            */
        ,   clearAllIntervals: function(){

                var interval_id = window.setInterval("", 9999);
                // Get a reference to the last interval +1
                for (var i = 1; i < interval_id; i++)
                    window.clearInterval( i );
            }

            /**
            * Show modal window and render a template, runs a callback function too
            *
            * @param { object } configuration object {

                  @param { string } modal header title
                , @param { string } html content
                , @param { numeric } width
                , @param { numeric } height
                , @param { function } a callback function to be called after show
            }
            *
            */
        ,   showModalWindow: function( config ){
                // console.log( config );

                if( !({}).toString.call(config).slice(8,-1) === 'Object' )
                    return;

                var modalHtml = '<div class="modal-over-screen"></div><div class="box-modal-single">';
                modalHtml += '<a href="../images" class="close-modal-button"></a>';
                if( typeof config.title != undefined){
                    modalHtml += '<h4 class="title-modal-single">'+config.title+'</h4>';
                }
                modalHtml += '<div class="content-modal-single">'+config.content+'</div>';
                modalHtml += '</div>';

                $( 'body ').append( modalHtml );

                //estilos a la ventana modal
                $( '.box-modal-pqr' ).css({
                    'display': 'none',
                    'position': 'fixed',
                    'z-index': '99999',
                    'left': '50%',
                    'top': '50%',
                    'width': config.width - 28,
                    'height': config.height - 28,
                    'margin-left': '-' + (config.width / 2) + 'px',
                    'margin-top': '-'+ ( config.height / 2) + 'px'
                });

                //estilos a la pantalla negra de fondo
                $( '.modal-over-screen' ).css( {
                        'display': 'none',
                        'position': 'fixed',
                        'top': '0',
                        'left':'0',
                        'width': '100%',
                        'height': '100%',
                        'z-index': '9999',
                        'background-color': 'rgba(0, 0, 0, 0.5)',
                        'color': '#FFF'
                    } );

                //estilos a el contenido que se le pasa
                $( '.content-modal-pqr' ).css({
                        'width': '100%',
                        'height': '100%'
                });

                $( '.titulo-modal-pqr' ).css({
                        'text-align': 'left',
                        'margin': '0px',
                        'padding': '0px',
                        'font-family': 'Open Sans',
                        'font-style': 'italic',
                        'font-weight': 'bold',
                        'font-size': '16px',
                        'color': '#E02229'
                });

                $( '.modal-over-screen' ).fadeIn();
                $( '.box-modal-pqr' ).fadeIn();

                this.closeModalWindow();

                // runs a callback after show
                if( typeof callback != 'undefined' ){
                    callback.call();
                }
            }

            /**
            * Close modal window
            *
            */
        ,   closeModalWindow: function(){

                var callback_remove = function(){ $(this).remove(); }

                $( document ).ready( function(){

                    $( 'body' ).delegate( '.close-modal-button', 'click', function( e ){

                        e.preventDefault();

                        $( '.content-modal-pqr' ).html( '' );
                        $( '.modal-over-screen' ).fadeOut( 'normal' , callback_remove);
                        $( '.box-modal-pqr' ).fadeOut( 'normal' , callback_remove);

                    });

                    $( 'body' ).delegate( '.modal-over-screen', 'click', function(e){

                        $( '.content-modal-pqr' ).html( '' );
                        $( '.modal-over-screen' ).fadeOut( 'normal' , callback_remove);
                        $( '.box-modal-pqr' ).fadeOut( 'normal' , callback_remove);
                    });
                });


                // Esc key press
                $( document ).keyup( function( e ){

                    var keyCode = e.which || e.keyCode;

                    if( keyCode == 27 ){
                        $( '.content-modal-pqr' ).html( '' );
                        $( '.modal-over-screen' ).fadeOut( 'normal' , callback_remove );
                        $( '.box-modal-pqr' ).fadeOut( 'normal' , callback_remove);
                    }
                });
            }

            /**
            * Close modal window
            *
            */
        ,   _closeModalWindow: function(){

                $( '.box-modal-pqr .body' ).html( '' );
                $( '.modal-over-screen' ).fadeOut();
                $( '.box-modal-pqr' ).fadeOut();
            }

            /**
            *
            *
            */
        ,   htmlEntities: function( str ) {
                return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
            }

            /**
            * Parse a json string to JS format
            *
            */
        ,   jsonToObject: function( text ){


                text = text.replace(/'/g, '"');

                var object = JSON.parse( text, function (key, value) {
                        var type;
                    if (value && typeof value === 'object') {
                        type = value.type;
                        if (typeof type === 'string' && typeof window[type] === 'function') {
                            return new (window[type])(value);
                        }
                    }
                    return value;
                });

                return object;
            }

            /**
            * Gets any elements from array in random and withot repeat
            *
            * @param { array } array of elements
            * @param { numeric } number of items to be get
            *
            *
            */
        ,   randomFrom: function ( array, n ) {
                var at = 0;
                var tmp, current, top = array.length;

                if(top) while(--top && at++ < n) {
                    current = Math.floor(Math.random() * (top - 1));
                    tmp = array[current];
                    array[current] = array[top];
                    array[top] = tmp;
                }

                return array.slice(-n);
            }

            /**
            * Customize some functions from Date
            *
            */
        ,   customizeDate: function(){

                Date.prototype.getHoursTwoDigits = function(){
                    var retval = this.getHours();
                    if (retval < 10){
                        return ("0" + retval.toString());
                    }else {
                        return retval.toString();
                    }
                }

                Date.prototype.getMinutesTwoDigits = function(){
                    var retval = this.getMinutes();
                    if (retval < 10){
                        return ("0" + retval.toString());
                    }else {
                        return retval.toString();
                    }
                }
            }

            /**
            * Redirect to an specific url or refresh the page
            * @param { string } the url to be redirect to
            *
            */
        ,   redirect: function( url ){
                if( url != undefined && url != '' && this.isUrl(url) ){
                    window.location = url;
                }else{
                    window.location.reload();
                }
            }

        /**
            * random array
            *
            * @param { Array } the number to be changed
            * @return { Array } the number with dots
            *
            */
        ,   shuffle: function(array){
              var j, temp;
              for(var i = array.length - 1; i > 0; i--){
                j = Math.floor(Math.random() * (i + 1));
                temp = array[i];
                array[i] = array[j];
                array[j] = temp;
              }
              return array;
            }

        /**
        * metodo rtrim como el del lenguaje php
        */
        , rtrim: function( str, filter ){

            if( str === null || str === undefined)
                return str;

            filter || ( filter = '\\s|\\&nbsp;' );

            var pattern = new RegExp('(' + filter + ')*$', 'g');
            return str.toString().replace(pattern, "");
        }

        /**
        * metodo ltrim como el del lenguaje php
        */
        , ltrim: function( str, filter ){

            if( str === null || str === undefined)
                return str;

            filter || ( filter = '\\s|\\&nbsp;' );

            var pattern = new RegExp('^(' + filter + ')*', 'g');
            return str.toString().replace(pattern, "");
        }

        /**
        * metodo trim como el del lenguaje php
        */
        , trim: function( str, filter ){

            filter || ( filter = '\\s|\\&nbsp;' );
            return this.ltrim( this.rtrim(str, filter), filter );
        }

        /**
        * validate the urls
        */
        , isUrl : function( str ){

            // var patt = /^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+\.[a-zA-Z]{2,3}(\/([^\n\r\s])*)?(\?([^\n\r\s])*)?/i;
            var patt = /^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+(\/(.)*)?(\?(.)*)?/i;

            return patt.test( str );
        }

        /**
        * extrac the urls
        */
        , pullUrl : function( str ){

            var patt = /((http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+\.[a-zA-Z]{2,3}(\/([^\n\r\s])*)?(\?([^\n\r\s])*)?)/gi;

            var _return = patt.exec( str );

            if( ({}).toString.call(_return).slice(8,-1) === 'Array' )
                return _return[0];

            return _return;
        }

        /**
        * wrap url to a link element
        */
        , urlWrapLink : function( str ){

            var patt = /((http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_\+~#=]+)+\.[a-zA-Z]{2,3}(\/([^\n\r\s])*)?(\?([^\n\r\s])*)?)/gi;

            return str.replace( patt, '<a href="$&" target="_blank">$&</a>' );
        }

        /**
        *  Sets a loading spinner in a box
        * @param { selector } String|Object Selector jQuery
        * @param { text } String Message of alert
        */
        ,   setSpinner: function( selector, text ){
                text || (text = '');
                if ( !selector ) return;

                var $spinner = $(selector).find( '.wrapper-spinner' ).length ? $(selector).find( '.wrapper-spinner' ) : $('<div class="wrapper-spinner">');

                $spinner.html('<div class="inner-spinner"></div>');
                if( text.length ){
                    $spinner.find( '> .inner-spinner' ).prepend( '<p>'+ text +'</p>' );
                }

                // attach the spinner to the selector
                $spinner.appendTo( selector );

                $spinner.each(function(index, elm) {

                    var $parent = $(elm).parent();
                    var parentWidth = $parent.outerWidth(true);
                    var parentHeight = $parent.outerHeight(true);

                    $(elm).css({
                            'display': 'block',
                            'position': 'absolute',
                            'top': '0px',
                            'left': '0px',
                            'width': parentWidth,
                            'min-height': '30px',
                            'height': '100%',
                            'z-index': '1006'
                          }).find('.inner-spinner')
                              .css({
                                'display': 'block',
                                'position': 'absolute',
                                'top': '50%',
                                'left': '50%',
                                'margin-left': function (dim) {
                                    return '-'+ ( $(this).outerWidth(true) / 2 ) +'px';
                                },
                                'margin-top': function (dim) {
                                    return '-'+ ( $(this).outerHeight(true) / 2 ) +'px';
                                }
                              })
                            .end().parent()
                                  .css({
                                        'position': function (indx, pos) {

                                            var posUp = pos;
                                            if( posUp == 'static' ) posUp = 'relative';
                                            return posUp;
                                        },
                                        'min-height': function (dim) {
                                            return $(elm).css('min-height');
                                        }
                                  });
                });
            }

        /**
        * Removes the loading spinner and trigger a callback
        * @param { time } Integer timeout
        * @param { callback } Function
        * @param { wrap } String|Object wrapper jQuery element
        * @return { type } return description
        *
        */
        ,   removeSpinner: function( options ){

                options || (options = {});

                var defaults = {
                    'time': 0,
                    'callback': null,
                    'wrap': 'body',
                    'direct': false
                }, settings = {};

                settings = $.extend({}, defaults, options);

                var selector = (settings.direct && settings.wrap) ? '> .wrapper-spinner' : '.wrapper-spinner',
                    $selector = null;

                //Remove spinner of parent element if wrap is passed
                if( $.prototype.isPrototypeOf(settings.wrap) ){
                    $selector = settings.wrap.find( selector );

                }else if( settings.wrap ){
                    $selector = $( settings.wrap ).find( selector );
                }else{
                    $selector = $( selector );
                }

                setTimeout( function(){

                    $selector.remove();
                    if( ({}).toString.call(settings.callback).slice(8,-1) === 'Function' )
                        settings.callback.call();

                }, settings.time );

                return;
            }

        /**
        * convierte por el momento links de youtube a url embed
        * @param { String } url video
        * @return { String } url video embed
        */
        ,   convertVideoEmbed: function( urlVideo, type ) {
                urlVideo = this.trim(urlVideo);
                type || (type = 'default');
                var isVideo = false;

                if( !this.isUrl(urlVideo) ){
                    return '';
                }

                var patt = null;
                var convertVideo = {
                    'youtube' : function(type) {
                        patt = /watch\?v\=/gi;

                        switch( type.toLowerCase() ) {
                            case 'videoid':
                                patt = /^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}youtube\.com\/(watch\?v=|v\/|embed\/)/i;
                            break;

                            case 'watch':
                                patt = /(v\/|u\/\w\/|embed\/|\&v=)/gi;
                            break;

                            case 'embed':
                                patt || (patt = patt);
                            break;

                            default: patt = ''; break;
                        }

                        var typeEmbed = {
                            'embed': 'embed/',
                            'swfobject': 'v/',
                            'videoid': '',
                            'default': 'embed/',
                            'watch': 'watch?v='
                        };

                        urlVideo = urlVideo.replace( patt, typeEmbed[type] );
                    },
                    'youtu.be' : function (type) {
                        patt = /^http[s]?:\/\/youtu\.be\/([\w]+)/gi;

                        switch( type.toLowerCase() ) {
                            case 'videoid':
                                patt = /^(http[s]?:\/\/youtu\.be\/)/gi;
                            break;

                            case 'embed':
                                patt || (patt = patt);
                            break;

                            default: patt = ''; break;
                        }

                        var typeEmbed = {
                            'embed': 'https://www.youtube.com/embed/$1',
                            'swfobject': 'https://www.youtube.com/v/$1',
                            'videoid': '',
                            'default': 'https://www.youtube.com/embed/$1',
                            'watch': 'https://www.youtube.com/watch?v=$1'
                        };

                        urlVideo = urlVideo.replace( patt, typeEmbed[type] );
                    },
                    'vimeo' : function(type) {},
                    'default': function (type) { /*urlVideo = false;*/ }
                };

                $.each(convertVideo, function(index, value) {

                    if( urlVideo.search(index) !== -1 ){
                        convertVideo[index](type);
                        isVideo = true;
                    }
                });

                if( !isVideo ){
                    convertVideo['default'](type);
                }

                return urlVideo;
            }
        /**
        * formatear fecha a lenguaje humano
        * @param { Object | String } date
        * @return { String } date formate
        *
        */
        ,   formatDateSpanish: function( fecha, mark ){

                // var reg = /^\d{4}\-\d{2}\-\d{2}\s\d{2}\:\d{2}:\d{2}$/;
                //  reg.test( fecha );

                if( typeof mark == 'undefined' )
                    mark = false;

                var dayNames = [
                    "Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"
                ],
                monthNames = [
                    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
                ]

                if( ! fecha instanceof Date )
                    return false;

                var curr_date = fecha.getDate();
                var curr_month = fecha.getMonth();
                var curr_year = fecha.getFullYear();

                var strReturn = monthNames[ curr_month ]+' '+curr_date+' de '+curr_year;

                if( mark ){

                    var date_day = curr_date,
                        date_month = curr_month+1,
                        date_year = curr_year;

                    if( date_day.length == 1 )
                        date_day = '0'+date_day;

                    if( date_month.length == 1 )
                        date_month = '0'+date_month;

                    strReturn = date_year+'-'+date_month+'-'+date_day;
                }

                return strReturn;
            }

        /**
        * Build URI with route and base url
        */
        ,   urlFull: function ( route ){

            if( !this.isUrl(document.url) || this.isUrl(route)  )
                return route;

            route || (route = '');
            var patt = /^\//;
            patt.test(route) || (route = '/'+route);

            return document.url + route;
        }

         /**
        * Build URI with route and base url
        */
        ,   urlPlatform: function ( route ){

            if( !this.isUrl(document.url) || this.isUrl(route)  )
                return route;

            route || (route = '');
            var patt = /^\//;
            patt.test(route) || (route = '/'+route);

            return document.platform + route;
        }

        /**
        * Show Alert box
        * @param Object options
        */
        ,   showAlertBox: function ( options ) {

                options || (options = {});

                var defaults = {
                    'title': false,
                    'text': '',
                    'wrapper': 'body',
                    'type': '',
                    'close': true,
                    'closeTime': 0,
                    'speedOpen': 'slow',
                    'speedClose': 'slow'
                }, settings = {};

                settings = $.extend({}, defaults, options);

                new PNotify({
                    title: settings.title,
                    text: settings.text,
                    type: settings.type,
                    hide: settings.close,
                    styling: 'bootstrap3',
                    onShow: function (e, notice) {
                        setTimeout(notice.remove, settings.closeTime);
                    }
                });
        }

        /**
        * Anchor with animation
        * @param Object options
        */
        ,   anchorJumpTo: function ( options ) {

                options || (options = {});

                var defaults = {
                    'parentDelegate': 'body',
                    'anchorLink': '',
                    'duration': 500,
                    'easing': 'swing',
                    'complete': null,
                    'gutter': 0
                }, settings = {};

                settings = $.extend({}, defaults, options);
                var $parentDeleg = '';

                if( $.prototype.isPrototypeOf(settings.parentDelegate) ){
                    $parentDeleg = settings.parentDelegate;
                }else{
                    $parentDeleg = $( settings.parentDelegate );
                }

                $parentDeleg.on('click', settings.anchorLink, function(event) {
                    event.preventDefault();
                    // event.stopPropagation();
                    $target = $( $(this).attr("href") );

                    if (navigator.userAgent.match(/(iPod|iPhone|iPad|Android)/)) {
                        window.scrollTo(0, $target.offset().top + settings.gutter) // first value for left offset, second value for top offset
                    }else{

                        $("html, body").animate({
                            scrollTop: ( $target.offset().top + settings.gutter ) + "px"
                        }, {
                            duration: settings.duration,
                            easing: settings.easing,
                            complete: settings.complete
                        });
                    }
                });
        }

        /**
        * Parse String True or false to Boolean value
        * @param String str
        */
        ,   strToBool: function (str) {

            return (/^(true|1)$/i).test( str.toString() );
        }

        /**
        * Removes html tags
        * @param String str
        */
        ,   stripTags: function (str, tags) {

            tags || (tags = 'a-z0-9');
            if( str === null || str === undefined)
                return str;

            // var pattern = /(<\?[a-z]*(\s[^>]*)?\?(>|$)|<!\[[a-z]*\[|\]\]>|<!DOCTYPE[^>]*?(>|$)|<\!\-\-[\s\S]*?(\-\->|$)|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi;

            var pattern = new RegExp('(<\\?['+tags+']*(\\s[^>]*)?\\?(>|$)|<!\\[['+tags+']*\\[|\\]\\]>|<!DOCTYPE[^>]*?(>|$)|<\\!\\-\\-[\\s\\S]*?(\\-\\->|$)|<['+tags+'\\?\\!\\/](['+tags+'\\_\\:\\.])*(\\s[^>]*)?(>|$))', 'gi');

            return str.replace(pattern, "");
        }

        /**
        * Removes html tags
        * @param String str
        */
        ,   strToNickname: function (str, prefix) {
            prefix || (prefix = '@');

            return prefix + str;
        }

        /**
        * link show more
        * @param Object options
        */
        ,   showMore: function ( options ) {

            options || (options = {});

            var defaults = {
                'parentDelegate': document,
                'container': '.container-more',
                'maxlen': 150,
                'toggle': false

            }, settings = {};

            settings = $.extend({}, defaults, options);
            var $container = '',
                $parentDeleg = '',
                $wrapperMore = '',
                fullContent = '',
                trunk = '';

            if( $.prototype.isPrototypeOf(settings.container) ){
                $container = settings.container;
            }else{
                $container = $( settings.container );
            }

            if( $container.find( '.wrapper-more' ).length ) return;

            $container.wrapInner('<div class="wrapper-more"></div>');
            $wrapperMore = $container.find( '.wrapper-more' );

            var $moreLink = $('<a href="#" class="link-more">').text('Ver más');
            var $lessLink = $('<a href="#" class="link-less">').text('Ver menos');

            $moreLink.appendTo( $container );
            $lessLink.appendTo( $container );

            fullContent  = $wrapperMore.html();

            if( $wrapperMore.text().length > settings.maxlen ){

                trunk = $wrapperMore.text().slice(0, settings.maxlen) + "...";
                $wrapperMore.text( trunk );
            }

            $moreLink.click(function (event) {
                event.stopPropagation();
                event.preventDefault();
                $wrapperMore.html( fullContent );
                $moreLink.hide();
                $lessLink.show();
            });

            $lessLink.click(function (event) {
                event.stopPropagation();
                event.preventDefault();
                $wrapperMore.text( trunk );
                $moreLink.show();
                $lessLink.hide();
            });

            if ( $wrapperMore.text().length < settings.maxlen ) {

                $moreLink.hide();
                $lessLink.hide();
                return;
            }

            $moreLink.show();
            $lessLink.hide();
        }
        /**
        * link show more
        * @param Object options
        */
        ,   getCsrf: function () {

            var csrf = {};

            return csrf = {
                getCookie: function (name) {
                    var cookieValue = null;
                    if (document.cookie && document.cookie != '') {
                        var cookies = document.cookie.split(';');
                        for (var i = 0; i < cookies.length; i++) {
                            var cookie = jQuery.trim(cookies[i]);
                            // Does this cookie string begin with the name we want?
                            if (cookie.substring(0, name.length + 1) == (name + '=')) {
                                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                                break;
                            }
                        }
                    }
                    return cookieValue;
                },
                sameOrigin: function (url) {
                    // url could be relative or scheme relative or absolute
                    var host = document.location.host; // host + port
                    var protocol = document.location.protocol;
                    var sr_origin = '//' + host;
                    var origin = protocol + sr_origin;
                    // Allow absolute or scheme relative URLs to same origin
                    return (url == origin || url.slice(0, origin.length + 1) == origin + '/') ||
                        (url == sr_origin || url.slice(0, sr_origin.length + 1) == sr_origin + '/') ||
                        // or any other URL that isn't scheme relative or absolute i.e relative.
                        !(/^(\/\/|http:|https:).*/.test(url));
                },
                safeMethod: function(method) {
                    return (/^(GET|HEAD|OPTIONS|TRACE)$/.test(method));
                }
            };
        }

        /**
        * Check session app
        * @param { redirect } the boolean to action redirect
        */
        ,   checkSession: function (redirect) {
            redirect = redirect === undefined ? true : redirect;
            var login_tp = $('meta[name="login-tp"]').attr('content');

            if(parseInt(login_tp) === 1){
                return true;
            }

            if(redirect === true){
                this.redirect();
            }
            return false;
        }

        /**
        * get platform stata
        * @param String state
        */
        ,   getState: function( state ) {

            switch (state) {
                case 'progress': return 1;
                case 'review': return 2;
                case 'cancelled': return 3;
                case 'live': return 4;
                case 'correction': return 5;
                case 'confirm': return 6;
                case 'confirmed': return 7;
                case 'active': return 8;
                case 'inactive': return 9;
                case 'feedback': return 10;
                case 'complete': return 11;
                case 'qualified': return 12;
                case 'removed': return 13;
                case 'pending': return 14;
                case 'evaluated': return 15;
                case 'closed': return 16;
                default: return 'Not state identified';
            }
        }

        /**
        * get platform stata
        * @param String orientation
        */
        ,   getOrientation: function( orientation ) {

            switch (orientation) {
                case 'internal': return 1;
                case 'external': return 2;
                default: return 'Not orientation identified';
            }
        }

        /**
        * get param (Default values)
        */
        ,   dv: function(  ) {

            return {
                'avatar': 'http://static.tuproyecto.com/images/svg/no-user-image.svg'
            }
        }

        /**
        * reload social buttons share
        */
        ,   renderSocialBtns: function () {
            // Render twitter button share
            if( window.twttr && window.twttr.widgets ){
                window.twttr.widgets.load();
            }
            // Render facebook button share
            if( window.FB && window.FB.XFBML ){
                window.FB.XFBML.parse();
            }
            // Render linkedin button share
            if( window.IN && typeof(window.IN.parse) == 'function' ){
                window.IN.parse();
            }
        }

        /**
        * set max length in a string
        * @param String str
        * @param Number maxlength
        */
        ,   maxLen: function (str, maxlength, strCont) {

            if ( ({}).toString.call(str).slice(8,-1) !== 'String' )
                return false

            maxlength || (maxlength = str.length);
            strCont || (strCont = '...');

            var strTrunk = str.slice(0, maxlength);

            if( str.length != strTrunk.length ) {
                strTrunk += '...';
            }

            return strTrunk;
        }

        /**
        * validate type file of attached
        * @param Numeric cod_type_attached
        */
        ,   codInDoc: function (cod_type_attached) {

            var inDoc = _.findIndex(window._tp.inDocs, function (value, index, list) {

                var typeFile = _.findKey(window._tp.getTypeAttached, function (v, k, o) {
                    return v == cod_type_attached;
                });

                return typeFile == value;
            });

            return inDoc;
        }

        /**
        * Format time
        * @param Numeric timeInSeconds
        */
        ,   formatTime: function (timeInSeconds) {

            var sec_numb = parseInt(timeInSeconds);
            var hours = Math.floor(sec_numb / 3600);
            var minutes = Math.floor((sec_numb - (hours * 3600)) / 60) + hours * 60;
            var seconds = sec_numb - (hours * 3600) - (minutes * 60);

            if (seconds < 10) { seconds = "0" + seconds; }
            return minutes + ':' + seconds;
        }

        /**
        * get cookies
        * @param String name
        */
        ,   getCookie: function (name) {
            var cookieValue = null;

            if (document.cookie && document.cookie != '') {
                var cookies = document.cookie.split(';');
                for (var i = 0; i < cookies.length; i++) {
                    var cookie = jQuery.trim(cookies[i]);
                    // Does this cookie string begin with the name we want?
                    if (cookie.substring(0, name.length + 1) == (name + '=')) {
                        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                        break;
                    }
                }
            }
            return cookieValue;
        }

        /**
        * get cookies as object
        * @param String name
        */
        ,   parseCookies: function (cookies) {
            cookies || (cookies = document.cookie);

            var list = {};

            cookies && cookies.split(';').forEach(function( cookie ) {
                var parts = cookie.split('=');
                list[parts.shift().trim()] = decodeURI(parts.join('='));
            });

            return list;
        }

        /**
        * Display the DataTables interface in Spanish
        */
        ,   dataTableES: function (){
            return {
                "sProcessing":     "<div class=\"overlay\"><i class=\"fa fa-refresh fa-spin\"></i></div>",
                "sLengthMenu":     "Mostrar _MENU_ registros",
                "sZeroRecords":    "No se encontraron resultados",
                "sEmptyTable":     "Ningún dato disponible en esta tabla",
                "sInfo":           "Mostrando registros del _START_ al _END_ de un total de _TOTAL_ registros",
                "sInfoEmpty":      "Mostrando registros del 0 al 0 de un total de 0 registros",
                "sInfoFiltered":   "(filtrado de un total de _MAX_ registros)",
                "sInfoPostFix":    "",
                "sSearch":         "Buscar:",
                "sUrl":            "",
                "sInfoThousands":  ",",
                "sLoadingRecords": "Cargando...",
                "oPaginate": {
                    "sFirst":    "Primero",
                    "sLast":     "Último",
                    "sNext":     "Siguiente",
                    "sPrevious": "Anterior"
                },
                "oAria": {
                    "sSortAscending":  ": Activar para ordenar la columna de manera ascendente",
                    "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                }
            }
        }
        /**
        * alert dialog
        * @param options Object
        */
        ,   alertDialog: function (options) {
            options || (options = {});

            var defaults = {
                title: false,
                text: ''
            };
            var settings = $.extend({}, defaults, options);

            new PNotify({
                title: settings.title,
                text: settings.text,
                icon: 'glyphicon glyphicon-info-sign',
                hide: false,
                type: 'info',
                confirm: {
                    confirm: true,
                    buttons: [{
                        text: 'Ok',
                        addClass: 'btn-default',
                        click: function(notice) {
                            notice.remove();
                        }
                    },
                    null]
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                },
                addclass: 'stack-modal',
                styling: 'bootstrap3',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false, 'overlay_close': true}
            });
        }

        /**
        * confirm dialog
        * @param options Object
        */
        ,   confirmDialog: function (options) {
            options || (options = {});

            var defaults = {
                title: false,
                text: '',
                onConfirm: function () {},
                onCancel: function () {}
            };
            var settings = $.extend({}, defaults, options);

            (new PNotify({
                title: settings.title,
                text: settings.text,
                icon: 'glyphicon glyphicon-question-sign',
                hide: false,
                type: 'info',
                confirm: {
                    confirm: true
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                },
                addclass: 'stack-modal',
                styling: 'bootstrap3',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false, 'overlay_close': true}

            })).get().on('pnotify.confirm', function(notice) {
                settings.onConfirm.call(null, notice, true);
            }).on('pnotify.cancel', function(notice) {
                settings.onCancel.call(null, notice, false);
            });
        }

        /**
        * prompt dialog
        * @param options Object
        */
        ,   promptDialog: function (options) {
            options || (options = {});

            var defaults = {
                title: false,
                text: '',
                prompt_default: '',
                onConfirm: function () {},
                onCancel: function () {}
            };
            var settings = $.extend({}, defaults, options);

            (new PNotify({
                title: settings.title,
                text: settings.text,
                icon: 'glyphicon glyphicon-question-sign',
                hide: false,
                type: 'info',
                confirm: {
                    prompt: true,
                    prompt_default: settings.prompt_default
                },
                buttons: {
                    closer: false,
                    sticker: false
                },
                history: {
                    history: false
                },
                addclass: 'stack-modal',
                styling: 'bootstrap3',
                stack: {'dir1': 'down', 'dir2': 'right', 'modal': false, 'overlay_close': true}

            })).get().on('pnotify.confirm', function(e, notice, val) {
                settings.onConfirm.call(null, notice, val)
            }).on('pnotify.cancel', function(e, notice) {
                settings.onCancel.call(null, notice);
            });
        }
    };

    return Misc;

}));

(function () {

    var laroute = (function () {

        var routes = {

            absolute: false,
            rootUrl: 'http://localhost',
            routes : [{"host":null,"methods":["GET","HEAD"],"uri":"login","name":"login","action":"App\Http\Controllers\Auth\LoginController@showLoginForm"},{"host":null,"methods":["POST"],"uri":"login","name":null,"action":"App\Http\Controllers\Auth\LoginController@login"},{"host":null,"methods":["GET","HEAD"],"uri":"logout","name":"auth.logout","action":"App\Http\Controllers\Auth\LoginController@logout"},{"host":null,"methods":["GET","HEAD"],"uri":"\/","name":"dashboard","action":"App\Http\Controllers\HomeController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"valid","name":"usuario.valid.email","action":"App\Http\Controllers\UsuarioController@verifyEmail"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/search","name":"usuario.search","action":"App\Http\Controllers\UsuarioController@search"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/exportar","name":"usuario.exportar","action":"App\Http\Controllers\UsuarioController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/profesion","name":"usuario.profesion.index","action":"App\Http\Controllers\ProfesionPersonaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/profesion\/create","name":"usuario.profesion.create","action":"App\Http\Controllers\ProfesionPersonaController@create"},{"host":null,"methods":["POST"],"uri":"usuario\/profesion","name":"usuario.profesion.store","action":"App\Http\Controllers\ProfesionPersonaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/profesion\/{profesion}","name":"usuario.profesion.show","action":"App\Http\Controllers\ProfesionPersonaController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/profesion\/{profesion}\/edit","name":"usuario.profesion.edit","action":"App\Http\Controllers\ProfesionPersonaController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"usuario\/profesion\/{profesion}","name":"usuario.profesion.update","action":"App\Http\Controllers\ProfesionPersonaController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/ocupacion","name":"usuario.ocupacion.index","action":"App\Http\Controllers\OcupacionPersonaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/ocupacion\/create","name":"usuario.ocupacion.create","action":"App\Http\Controllers\OcupacionPersonaController@create"},{"host":null,"methods":["POST"],"uri":"usuario\/ocupacion","name":"usuario.ocupacion.store","action":"App\Http\Controllers\OcupacionPersonaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/ocupacion\/{ocupacion}","name":"usuario.ocupacion.show","action":"App\Http\Controllers\OcupacionPersonaController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/ocupacion\/{ocupacion}\/edit","name":"usuario.ocupacion.edit","action":"App\Http\Controllers\OcupacionPersonaController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"usuario\/ocupacion\/{ocupacion}","name":"usuario.ocupacion.update","action":"App\Http\Controllers\OcupacionPersonaController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/rol","name":"usuario.rol.index","action":"App\Http\Controllers\RolUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"usuario\/rol","name":"usuario.rol.store","action":"App\Http\Controllers\RolUsuarioController@store"},{"host":null,"methods":["DELETE"],"uri":"usuario\/rol\/{rol}","name":"usuario.rol.destroy","action":"App\Http\Controllers\RolUsuarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/equipo","name":"usuario.equipo.index","action":"App\Http\Controllers\GrupoUsuarioController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/equipo\/{equipo}","name":"usuario.equipo.show","action":"App\Http\Controllers\GrupoUsuarioController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario","name":"usuario.index","action":"App\Http\Controllers\UsuarioController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"usuario\/{usuario}","name":"usuario.show","action":"App\Http\Controllers\UsuarioController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/usuario","name":"rol.usuario.index","action":"App\Http\Controllers\UsuarioRolController@index"},{"host":null,"methods":["POST"],"uri":"rol\/usuario","name":"rol.usuario.store","action":"App\Http\Controllers\UsuarioRolController@store"},{"host":null,"methods":["DELETE"],"uri":"rol\/usuario\/{usuario}","name":"rol.usuario.destroy","action":"App\Http\Controllers\UsuarioRolController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/permiso","name":"rol.permiso.index","action":"App\Http\Controllers\PermisoModuloController@index"},{"host":null,"methods":["POST"],"uri":"rol\/permiso","name":"rol.permiso.store","action":"App\Http\Controllers\PermisoModuloController@store"},{"host":null,"methods":["DELETE"],"uri":"rol\/permiso\/{permiso}","name":"rol.permiso.destroy","action":"App\Http\Controllers\PermisoModuloController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"rol","name":"rol.index","action":"App\Http\Controllers\RolController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/create","name":"rol.create","action":"App\Http\Controllers\RolController@create"},{"host":null,"methods":["POST"],"uri":"rol","name":"rol.store","action":"App\Http\Controllers\RolController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/{rol}","name":"rol.show","action":"App\Http\Controllers\RolController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"rol\/{rol}\/edit","name":"rol.edit","action":"App\Http\Controllers\RolController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"rol\/{rol}","name":"rol.update","action":"App\Http\Controllers\RolController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/categories","name":"comunidad.categoria.categories","action":"App\Http\Controllers\CategoriaCanalController@categories"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/usuario","name":"comunidad.canal.usuario.index","action":"App\Http\Controllers\CanalUsuarioController@index"},{"host":null,"methods":["POST"],"uri":"comunidad\/canal\/usuario","name":"comunidad.canal.usuario.store","action":"App\Http\Controllers\CanalUsuarioController@store"},{"host":null,"methods":["DELETE"],"uri":"comunidad\/canal\/usuario\/{usuario}","name":"comunidad.canal.usuario.destroy","action":"App\Http\Controllers\CanalUsuarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/profesion","name":"comunidad.canal.profesion.index","action":"App\Http\Controllers\VinculoCanalController@index"},{"host":null,"methods":["POST"],"uri":"comunidad\/canal\/profesion","name":"comunidad.canal.profesion.store","action":"App\Http\Controllers\VinculoCanalController@store"},{"host":null,"methods":["DELETE"],"uri":"comunidad\/canal\/profesion\/{profesion}","name":"comunidad.canal.profesion.destroy","action":"App\Http\Controllers\VinculoCanalController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria","name":"comunidad.categoria.index","action":"App\Http\Controllers\CategoriaCanalController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/create","name":"comunidad.categoria.create","action":"App\Http\Controllers\CategoriaCanalController@create"},{"host":null,"methods":["POST"],"uri":"comunidad\/categoria","name":"comunidad.categoria.store","action":"App\Http\Controllers\CategoriaCanalController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/{categorium}","name":"comunidad.categoria.show","action":"App\Http\Controllers\CategoriaCanalController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/categoria\/{categorium}\/edit","name":"comunidad.categoria.edit","action":"App\Http\Controllers\CategoriaCanalController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"comunidad\/categoria\/{categorium}","name":"comunidad.categoria.update","action":"App\Http\Controllers\CategoriaCanalController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal","name":"comunidad.canal.index","action":"App\Http\Controllers\CanalController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/create","name":"comunidad.canal.create","action":"App\Http\Controllers\CanalController@create"},{"host":null,"methods":["POST"],"uri":"comunidad\/canal","name":"comunidad.canal.store","action":"App\Http\Controllers\CanalController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/{canal}","name":"comunidad.canal.show","action":"App\Http\Controllers\CanalController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"comunidad\/canal\/{canal}\/edit","name":"comunidad.canal.edit","action":"App\Http\Controllers\CanalController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"comunidad\/canal\/{canal}","name":"comunidad.canal.update","action":"App\Http\Controllers\CanalController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/mentores","name":"mentoria.mentores.index","action":"App\Http\Controllers\MentorController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/mentores\/{mentore}","name":"mentoria.mentores.show","action":"App\Http\Controllers\MentorController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"mentoria\/mentores\/{mentore}","name":"mentoria.mentores.update","action":"App\Http\Controllers\MentorController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/discusion","name":"mentoria.discusion.index","action":"App\Http\Controllers\DiscusionMentoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria","name":"mentoria.index","action":"App\Http\Controllers\AsesoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"mentoria\/{mentorium}","name":"mentoria.show","action":"App\Http\Controllers\AsesoriaController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/search","name":"convocatoria.search","action":"App\Http\Controllers\ConvocatoriaController@search"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador\/exportar\/{register}","name":"convocatoria.fase.documentador.exportar","action":"App\Http\Controllers\DocumentadorController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador","name":"convocatoria.fase.documentador.index","action":"App\Http\Controllers\DocumentadorController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/documentador\/{documentador}","name":"convocatoria.fase.documentador.show","action":"App\Http\Controllers\DocumentadorController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/fase\/documentador\/{documentador}","name":"convocatoria.fase.documentador.update","action":"App\Http\Controllers\DocumentadorController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/compromiso","name":"convocatoria.fase.compromiso.index","action":"App\Http\Controllers\CartaCompromisoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase\/compromiso\/{compromiso}","name":"convocatoria.fase.compromiso.show","action":"App\Http\Controllers\CartaCompromisoController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/fase\/compromiso\/{compromiso}","name":"convocatoria.fase.compromiso.update","action":"App\Http\Controllers\CartaCompromisoController@update"},{"host":null,"methods":["POST"],"uri":"convocatoria\/fase\/orden","name":"convocatoria.fase.orden","action":"App\Http\Controllers\FaseController@order"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/fase","name":"convocatoria.fase.index","action":"App\Http\Controllers\FaseController@index"},{"host":null,"methods":["POST"],"uri":"convocatoria\/fase","name":"convocatoria.fase.store","action":"App\Http\Controllers\FaseController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/fase\/{fase}","name":"convocatoria.fase.update","action":"App\Http\Controllers\FaseController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/usuario","name":"convocatoria.usuario.index","action":"App\Http\Controllers\FaseUsuarioController@index"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/usuario\/{usuario}","name":"convocatoria.usuario.update","action":"App\Http\Controllers\FaseUsuarioController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/reporte","name":"convocatoria.reporte.index","action":"App\Http\Controllers\Reportes\ConvocatoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/categoria","name":"convocatoria.categoria.index","action":"App\Http\Controllers\CategoriaProcesoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/categoria\/create","name":"convocatoria.categoria.create","action":"App\Http\Controllers\CategoriaProcesoController@create"},{"host":null,"methods":["POST"],"uri":"convocatoria\/categoria","name":"convocatoria.categoria.store","action":"App\Http\Controllers\CategoriaProcesoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/categoria\/{categorium}","name":"convocatoria.categoria.show","action":"App\Http\Controllers\CategoriaProcesoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/categoria\/{categorium}\/edit","name":"convocatoria.categoria.edit","action":"App\Http\Controllers\CategoriaProcesoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/categoria\/{categorium}","name":"convocatoria.categoria.update","action":"App\Http\Controllers\CategoriaProcesoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria","name":"convocatoria.index","action":"App\Http\Controllers\ConvocatoriaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/create","name":"convocatoria.create","action":"App\Http\Controllers\ConvocatoriaController@create"},{"host":null,"methods":["POST"],"uri":"convocatoria","name":"convocatoria.store","action":"App\Http\Controllers\ConvocatoriaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/{convocatorium}","name":"convocatoria.show","action":"App\Http\Controllers\ConvocatoriaController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"convocatoria\/{convocatorium}\/edit","name":"convocatoria.edit","action":"App\Http\Controllers\ConvocatoriaController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"convocatoria\/{convocatorium}","name":"convocatoria.update","action":"App\Http\Controllers\ConvocatoriaController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"categoriaproducto","name":"categoriaproducto.index","action":"App\Http\Controllers\CategoriaProductoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"resultadoevaluacion","name":"resultadoevaluacion.index","action":"App\Http\Controllers\ResultadoEvaluacionController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/search","name":"entidad.search","action":"App\Http\Controllers\EntidadController@search"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/etapa","name":"etapa.index","action":"App\Http\Controllers\EtapaProyectoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/etapa\/create","name":"etapa.create","action":"App\Http\Controllers\EtapaProyectoController@create"},{"host":null,"methods":["POST"],"uri":"entidad\/etapa","name":"etapa.store","action":"App\Http\Controllers\EtapaProyectoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/etapa\/{etapa}","name":"etapa.show","action":"App\Http\Controllers\EtapaProyectoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/etapa\/{etapa}\/edit","name":"etapa.edit","action":"App\Http\Controllers\EtapaProyectoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"entidad\/etapa\/{etapa}","name":"etapa.update","action":"App\Http\Controllers\EtapaProyectoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/industria","name":"industria.index","action":"App\Http\Controllers\CategoriaProyectoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/industria\/create","name":"industria.create","action":"App\Http\Controllers\CategoriaProyectoController@create"},{"host":null,"methods":["POST"],"uri":"entidad\/industria","name":"industria.store","action":"App\Http\Controllers\CategoriaProyectoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/industria\/{industrium}","name":"industria.show","action":"App\Http\Controllers\CategoriaProyectoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad\/industria\/{industrium}\/edit","name":"industria.edit","action":"App\Http\Controllers\CategoriaProyectoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"entidad\/industria\/{industrium}","name":"industria.update","action":"App\Http\Controllers\CategoriaProyectoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"entidad","name":"entidad.index","action":"App\Http\Controllers\EntidadController@index"},{"host":null,"methods":["PUT","PATCH"],"uri":"entidad\/{entidad}","name":"entidad.update","action":"App\Http\Controllers\EntidadController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/emprendimiento","name":"evaluacion.emprendimiento","action":"App\Http\Controllers\EvaluacionEmprendimientoController@evaluations"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/exportar","name":"evaluacion.exportar","action":"App\Http\Controllers\EvaluacionEmprendimientoController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/asignacion","name":"evaluacion.asignacion.index","action":"App\Http\Controllers\AsignacionJuradoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/asignacion\/{asignacion}","name":"evaluacion.asignacion.show","action":"App\Http\Controllers\AsignacionJuradoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion","name":"evaluacion.index","action":"App\Http\Controllers\EvaluacionEmprendimientoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"evaluacion\/{evaluacion}","name":"evaluacion.show","action":"App\Http\Controllers\EvaluacionEmprendimientoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/search","name":"curso.search","action":"App\Http\Controllers\CursoController@search"},{"host":null,"methods":["POST"],"uri":"curso\/tema\/contenido\/orden","name":"curso.tema.contenido.orden","action":"App\Http\Controllers\ContenidoCursoController@order"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/tema\/contenido","name":"curso.tema.contenido.index","action":"App\Http\Controllers\ContenidoCursoController@index"},{"host":null,"methods":["POST"],"uri":"curso\/tema\/contenido","name":"curso.tema.contenido.store","action":"App\Http\Controllers\ContenidoCursoController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"curso\/tema\/contenido\/{contenido}","name":"curso.tema.contenido.update","action":"App\Http\Controllers\ContenidoCursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/tema","name":"curso.tema.index","action":"App\Http\Controllers\TemaCursoController@index"},{"host":null,"methods":["POST"],"uri":"curso\/tema","name":"curso.tema.store","action":"App\Http\Controllers\TemaCursoController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"curso\/tema\/{tema}","name":"curso.tema.update","action":"App\Http\Controllers\TemaCursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"curso","name":"curso.index","action":"App\Http\Controllers\CursoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/create","name":"curso.create","action":"App\Http\Controllers\CursoController@create"},{"host":null,"methods":["POST"],"uri":"curso","name":"curso.store","action":"App\Http\Controllers\CursoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/{curso}","name":"curso.show","action":"App\Http\Controllers\CursoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"curso\/{curso}\/edit","name":"curso.edit","action":"App\Http\Controllers\CursoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"curso\/{curso}","name":"curso.update","action":"App\Http\Controllers\CursoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/search","name":"contenido.search","action":"App\Http\Controllers\ContenidoController@search"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido","name":"contenido.index","action":"App\Http\Controllers\ContenidoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/create","name":"contenido.create","action":"App\Http\Controllers\ContenidoController@create"},{"host":null,"methods":["POST"],"uri":"contenido","name":"contenido.store","action":"App\Http\Controllers\ContenidoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/{contenido}","name":"contenido.show","action":"App\Http\Controllers\ContenidoController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"contenido\/{contenido}\/edit","name":"contenido.edit","action":"App\Http\Controllers\ContenidoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"contenido\/{contenido}","name":"contenido.update","action":"App\Http\Controllers\ContenidoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"contenidocanal","name":"contenidocanal.index","action":"App\Http\Controllers\ContenidoCanalController@index"},{"host":null,"methods":["POST"],"uri":"contenidocanal","name":"contenidocanal.store","action":"App\Http\Controllers\ContenidoCanalController@store"},{"host":null,"methods":["DELETE"],"uri":"contenidocanal\/{contenidocanal}","name":"contenidocanal.destroy","action":"App\Http\Controllers\ContenidoCanalController@destroy"},{"host":null,"methods":["POST"],"uri":"file\/temp","name":"file.temp","action":"App\Http\Controllers\FileController@temp"},{"host":null,"methods":["POST"],"uri":"file\/crop","name":"file.crop","action":"App\Http\Controllers\FileController@crop"},{"host":null,"methods":["POST"],"uri":"file\/upload","name":"file.upload","action":"App\Http\Controllers\FileController@upload"},{"host":null,"methods":["GET","HEAD"],"uri":"adjunto\/documentador","name":"adjunto.documentador.index","action":"App\Http\Controllers\AdjuntoDocumentadorController@index"},{"host":null,"methods":["POST"],"uri":"adjunto\/documentador","name":"adjunto.documentador.store","action":"App\Http\Controllers\AdjuntoDocumentadorController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/exportar\/{acuerdo}","name":"marketplace.transacciones.acuerdo.exportar","action":"App\Http\Controllers\AcuerdoCompraController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/actividad","name":"marketplace.transacciones.acuerdo.actividad.index","action":"App\Http\Controllers\ActividadAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/actividad","name":"marketplace.transacciones.acuerdo.actividad.store","action":"App\Http\Controllers\ActividadAcuerdoController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/actividad\/{actividad}","name":"marketplace.transacciones.acuerdo.actividad.update","action":"App\Http\Controllers\ActividadAcuerdoController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/actividad\/{actividad}","name":"marketplace.transacciones.acuerdo.actividad.destroy","action":"App\Http\Controllers\ActividadAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/entregable","name":"marketplace.transacciones.acuerdo.entregable.index","action":"App\Http\Controllers\EntregableAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/entregable","name":"marketplace.transacciones.acuerdo.entregable.store","action":"App\Http\Controllers\EntregableAcuerdoController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/entregable\/{entregable}","name":"marketplace.transacciones.acuerdo.entregable.update","action":"App\Http\Controllers\EntregableAcuerdoController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/entregable\/{entregable}","name":"marketplace.transacciones.acuerdo.entregable.destroy","action":"App\Http\Controllers\EntregableAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/usuario","name":"marketplace.transacciones.acuerdo.usuario.index","action":"App\Http\Controllers\UsuarioAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/usuario","name":"marketplace.transacciones.acuerdo.usuario.store","action":"App\Http\Controllers\UsuarioAcuerdoController@store"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/usuario\/{usuario}","name":"marketplace.transacciones.acuerdo.usuario.destroy","action":"App\Http\Controllers\UsuarioAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/empresario","name":"marketplace.transacciones.acuerdo.empresario.index","action":"App\Http\Controllers\UsuarioEmpresarioController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo\/empresario","name":"marketplace.transacciones.acuerdo.empresario.store","action":"App\Http\Controllers\UsuarioEmpresarioController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/empresario\/{empresario}","name":"marketplace.transacciones.acuerdo.empresario.update","action":"App\Http\Controllers\UsuarioEmpresarioController@update"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/acuerdo\/empresario\/{empresario}","name":"marketplace.transacciones.acuerdo.empresario.destroy","action":"App\Http\Controllers\UsuarioEmpresarioController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/discusion","name":"marketplace.transacciones.discusion.index","action":"App\Http\Controllers\DiscusionAcuerdoController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/discusion","name":"marketplace.transacciones.discusion.store","action":"App\Http\Controllers\DiscusionAcuerdoController@store"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/transacciones\/discusion\/{discusion}","name":"marketplace.transacciones.discusion.destroy","action":"App\Http\Controllers\DiscusionAcuerdoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo","name":"marketplace.transacciones.acuerdo.index","action":"App\Http\Controllers\AcuerdoCompraController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/transacciones\/acuerdo","name":"marketplace.transacciones.acuerdo.store","action":"App\Http\Controllers\AcuerdoCompraController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/acuerdo\/{acuerdo}","name":"marketplace.transacciones.acuerdo.show","action":"App\Http\Controllers\AcuerdoCompraController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/transacciones\/acuerdo\/{acuerdo}","name":"marketplace.transacciones.acuerdo.update","action":"App\Http\Controllers\AcuerdoCompraController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/evaluacion","name":"marketplace.transacciones.evaluacion.index","action":"App\Http\Controllers\EvaluacionCompraController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/evaluacion\/{evaluacion}","name":"marketplace.transacciones.evaluacion.show","action":"App\Http\Controllers\EvaluacionCompraController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/transacciones\/evaluacion\/{evaluacion}","name":"marketplace.transacciones.evaluacion.update","action":"App\Http\Controllers\EvaluacionCompraController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones\/exportar","name":"marketplace.transacciones.exportar","action":"App\Http\Controllers\CompraController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/transacciones","name":"marketplace.transacciones.index","action":"App\Http\Controllers\CompraController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/compra","name":"marketplace.compra.index","action":"App\Http\Controllers\CompraController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/compra","name":"marketplace.compra.store","action":"App\Http\Controllers\CompraController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/compra\/{compra}","name":"marketplace.compra.show","action":"App\Http\Controllers\CompraController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/compra\/{compra}","name":"marketplace.compra.update","action":"App\Http\Controllers\CompraController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/exportar","name":"marketplace.exportar","action":"App\Http\Controllers\ProductoController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/vouchers","name":"marketplace.vouchers.index","action":"App\Http\Controllers\DetalleVoucherController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/vouchers\/{voucher}","name":"marketplace.vouchers.show","action":"App\Http\Controllers\DetalleVoucherController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/asignaciones","name":"marketplace.asignaciones.index","action":"App\Http\Controllers\AsignacionMarketplaceController@index"},{"host":null,"methods":["POST"],"uri":"marketplace\/asignaciones","name":"marketplace.asignaciones.store","action":"App\Http\Controllers\AsignacionMarketplaceController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/asignaciones\/{asignacione}","name":"marketplace.asignaciones.show","action":"App\Http\Controllers\AsignacionMarketplaceController@show"},{"host":null,"methods":["DELETE"],"uri":"marketplace\/asignaciones\/{asignacione}","name":"marketplace.asignaciones.destroy","action":"App\Http\Controllers\AsignacionMarketplaceController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace","name":"marketplace.index","action":"App\Http\Controllers\ProductoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"marketplace\/{marketplace}","name":"marketplace.show","action":"App\Http\Controllers\ProductoController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"marketplace\/{marketplace}","name":"marketplace.update","action":"App\Http\Controllers\ProductoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"asignacion","name":"asignacion.index","action":"App\Http\Controllers\AsignacionController@index"},{"host":null,"methods":["POST"],"uri":"asignacion","name":"asignacion.store","action":"App\Http\Controllers\AsignacionController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"asignacion\/{asignacion}","name":"asignacion.update","action":"App\Http\Controllers\AsignacionController@update"},{"host":null,"methods":["DELETE"],"uri":"asignacion\/{asignacion}","name":"asignacion.destroy","action":"App\Http\Controllers\AsignacionController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"discusion\/comentario","name":"discusion.comentario.index","action":"App\Http\Controllers\ComentarioDiscusionController@index"},{"host":null,"methods":["POST"],"uri":"discusion\/comentario","name":"discusion.comentario.store","action":"App\Http\Controllers\ComentarioDiscusionController@store"},{"host":null,"methods":["DELETE"],"uri":"discusion\/comentario\/{comentario}","name":"discusion.comentario.destroy","action":"App\Http\Controllers\ComentarioDiscusionController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"voucher","name":"voucher.index","action":"App\Http\Controllers\VoucherController@index"},{"host":null,"methods":["POST"],"uri":"voucher","name":"voucher.store","action":"App\Http\Controllers\VoucherController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/monitoreo12","name":"reportes.monitoreo12.index","action":"App\Http\Controllers\Reportes\Monitoreo12Controller@index"},{"host":null,"methods":["POST"],"uri":"reportes\/monitoreo12","name":"reportes.monitoreo12.store","action":"App\Http\Controllers\Reportes\Monitoreo12Controller@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/reto3","name":"reportes.reto3.index","action":"App\Http\Controllers\Reportes\Reto3Controller@index"},{"host":null,"methods":["POST"],"uri":"reportes\/reto3","name":"reportes.reto3.store","action":"App\Http\Controllers\Reportes\Reto3Controller@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/monitoreo","name":"reportes.monitoreo.index","action":"App\Http\Controllers\Reportes\MonitoreoController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/monitoreo","name":"reportes.monitoreo.store","action":"App\Http\Controllers\Reportes\MonitoreoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/seguimiento","name":"reportes.seguimiento.index","action":"App\Http\Controllers\Reportes\SeguimientoConvocatoriaController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/seguimiento","name":"reportes.seguimiento.store","action":"App\Http\Controllers\Reportes\SeguimientoConvocatoriaController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"reportes\/votos","name":"reportes.votos.index","action":"App\Http\Controllers\Reportes\VotoController@index"},{"host":null,"methods":["POST"],"uri":"reportes\/votos","name":"reportes.votos.store","action":"App\Http\Controllers\Reportes\VotoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"ciudades","name":"ciudades.index","action":"App\Http\Controllers\CiudadController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"privacidad","name":"privacidad.index","action":"App\Http\Controllers\PrivacidadContenidoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/respuestas\/exportar\/{usersurvey}","name":"formulario.respuestas.exportar","action":"App\Http\Controllers\RespuestaController@exportar"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/pregunta\/opcion","name":"formulario.pregunta.opcion.index","action":"App\Http\Controllers\OpcionPreguntaEncuestaController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/pregunta\/opcion","name":"formulario.pregunta.opcion.store","action":"App\Http\Controllers\OpcionPreguntaEncuestaController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"formulario\/pregunta\/opcion\/{opcion}","name":"formulario.pregunta.opcion.update","action":"App\Http\Controllers\OpcionPreguntaEncuestaController@update"},{"host":null,"methods":["DELETE"],"uri":"formulario\/pregunta\/opcion\/{opcion}","name":"formulario.pregunta.opcion.destroy","action":"App\Http\Controllers\OpcionPreguntaEncuestaController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/version","name":"formulario.version.index","action":"App\Http\Controllers\VersionFormularioController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/version","name":"formulario.version.store","action":"App\Http\Controllers\VersionFormularioController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/pregunta","name":"formulario.pregunta.index","action":"App\Http\Controllers\PreguntaFormularioController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/pregunta","name":"formulario.pregunta.store","action":"App\Http\Controllers\PreguntaFormularioController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"formulario\/pregunta\/{preguntum}","name":"formulario.pregunta.update","action":"App\Http\Controllers\PreguntaFormularioController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/subpregunta","name":"formulario.subpregunta.index","action":"App\Http\Controllers\SubpreguntaFormularioController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/subpregunta","name":"formulario.subpregunta.store","action":"App\Http\Controllers\SubpreguntaFormularioController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"formulario\/subpregunta\/{subpreguntum}","name":"formulario.subpregunta.update","action":"App\Http\Controllers\SubpreguntaFormularioController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/grupo","name":"formulario.grupo.index","action":"App\Http\Controllers\GrupoPreguntaEncuestaController@index"},{"host":null,"methods":["POST"],"uri":"formulario\/grupo","name":"formulario.grupo.store","action":"App\Http\Controllers\GrupoPreguntaEncuestaController@store"},{"host":null,"methods":["PUT","PATCH"],"uri":"formulario\/grupo\/{grupo}","name":"formulario.grupo.update","action":"App\Http\Controllers\GrupoPreguntaEncuestaController@update"},{"host":null,"methods":["DELETE"],"uri":"formulario\/grupo\/{grupo}","name":"formulario.grupo.destroy","action":"App\Http\Controllers\GrupoPreguntaEncuestaController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/respuesta","name":"formulario.respuesta.index","action":"App\Http\Controllers\UsuarioEncuestaController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario","name":"formulario.index","action":"App\Http\Controllers\FormularioController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/create","name":"formulario.create","action":"App\Http\Controllers\FormularioController@create"},{"host":null,"methods":["POST"],"uri":"formulario","name":"formulario.store","action":"App\Http\Controllers\FormularioController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/{formulario}","name":"formulario.show","action":"App\Http\Controllers\FormularioController@show"},{"host":null,"methods":["GET","HEAD"],"uri":"formulario\/{formulario}\/edit","name":"formulario.edit","action":"App\Http\Controllers\FormularioController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"formulario\/{formulario}","name":"formulario.update","action":"App\Http\Controllers\FormularioController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"foro\/categoria","name":"foro.categoria.index","action":"App\Http\Controllers\CategoriaForoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"foro\/categoria\/create","name":"foro.categoria.create","action":"App\Http\Controllers\CategoriaForoController@create"},{"host":null,"methods":["POST"],"uri":"foro\/categoria","name":"foro.categoria.store","action":"App\Http\Controllers\CategoriaForoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"foro\/categoria\/{categorium}","name":"foro.categoria.show","action":"App\Http\Controllers\CategoriaForoController@show"},{"host":null,"methods":["PUT","PATCH"],"uri":"foro\/categoria\/{categorium}","name":"foro.categoria.update","action":"App\Http\Controllers\CategoriaForoController@update"},{"host":null,"methods":["DELETE"],"uri":"foro\/categoria\/{categorium}","name":"foro.categoria.destroy","action":"App\Http\Controllers\CategoriaForoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"notificacion\/output","name":"notificacion.output.index","action":"App\Http\Controllers\NotificacionOutputController@index"},{"host":null,"methods":["POST"],"uri":"notificacion\/output","name":"notificacion.output.store","action":"App\Http\Controllers\NotificacionOutputController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/search","name":"evento.search","action":"App\Http\Controllers\EventoController@search"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/organizador","name":"evento.organizador.index","action":"App\Http\Controllers\OrganizadorEventoController@index"},{"host":null,"methods":["POST"],"uri":"evento\/organizador","name":"evento.organizador.store","action":"App\Http\Controllers\OrganizadorEventoController@store"},{"host":null,"methods":["DELETE"],"uri":"evento\/organizador\/{organizador}","name":"evento.organizador.destroy","action":"App\Http\Controllers\OrganizadorEventoController@destroy"},{"host":null,"methods":["GET","HEAD"],"uri":"evento","name":"evento.index","action":"App\Http\Controllers\EventoController@index"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/create","name":"evento.create","action":"App\Http\Controllers\EventoController@create"},{"host":null,"methods":["POST"],"uri":"evento","name":"evento.store","action":"App\Http\Controllers\EventoController@store"},{"host":null,"methods":["GET","HEAD"],"uri":"evento\/{evento}\/edit","name":"evento.edit","action":"App\Http\Controllers\EventoController@edit"},{"host":null,"methods":["PUT","PATCH"],"uri":"evento\/{evento}","name":"evento.update","action":"App\Http\Controllers\EventoController@update"},{"host":null,"methods":["GET","HEAD"],"uri":"patrocinador","name":"patrocinador.index","action":"App\Http\Controllers\PatrocinadorController@index"},{"host":null,"methods":["POST"],"uri":"patrocinador","name":"patrocinador.store","action":"App\Http\Controllers\PatrocinadorController@store"}],
            prefix: '',

            route : function (name, parameters, route) {
                route = route || this.getByName(name);

                if ( ! route ) {
                    return undefined;
                }

                return this.toRoute(route, parameters);
            },

            url: function (url, parameters) {
                parameters = parameters || [];

                var uri = url + '/' + parameters.join('/');

                return this.getCorrectUrl(uri);
            },

            toRoute : function (route, parameters) {
                var uri = this.replaceNamedParameters(route.uri, parameters);
                var qs  = this.getRouteQueryString(parameters);

                if (this.absolute && this.isOtherHost(route)){
                    return "//" + route.host + "/" + uri + qs;
                }

                return this.getCorrectUrl(uri + qs);
            },

            isOtherHost: function (route){
                return route.host && route.host != window.location.hostname;
            },

            replaceNamedParameters : function (uri, parameters) {
                uri = uri.replace(/\{(.*?)\??\}/g, function(match, key) {
                    if (parameters.hasOwnProperty(key)) {
                        var value = parameters[key];
                        delete parameters[key];
                        return value;
                    } else {
                        return match;
                    }
                });

                // Strip out any optional parameters that were not given
                uri = uri.replace(/\/\{.*?\?\}/g, '');

                return uri;
            },

            getRouteQueryString : function (parameters) {
                var qs = [];
                for (var key in parameters) {
                    if (parameters.hasOwnProperty(key)) {
                        qs.push(key + '=' + parameters[key]);
                    }
                }

                if (qs.length < 1) {
                    return '';
                }

                return '?' + qs.join('&');
            },

            getByName : function (name) {
                for (var key in this.routes) {
                    if (this.routes.hasOwnProperty(key) && this.routes[key].name === name) {
                        return this.routes[key];
                    }
                }
            },

            getByAction : function(action) {
                for (var key in this.routes) {
                    if (this.routes.hasOwnProperty(key) && this.routes[key].action === action) {
                        return this.routes[key];
                    }
                }
            },

            getCorrectUrl: function (uri) {
                var url = this.prefix + '/' + uri.replace(/^\/?/, '');

                if ( ! this.absolute) {
                    return url;
                }

                return this.rootUrl.replace('/\/?$/', '') + url;
            }
        };

        var getLinkAttributes = function(attributes) {
            if ( ! attributes) {
                return '';
            }

            var attrs = [];
            for (var key in attributes) {
                if (attributes.hasOwnProperty(key)) {
                    attrs.push(key + '="' + attributes[key] + '"');
                }
            }

            return attrs.join(' ');
        };

        var getHtmlLink = function (url, title, attributes) {
            title      = title || url;
            attributes = getLinkAttributes(attributes);

            return '<a href="' + url + '" ' + attributes + '>' + title + '</a>';
        };

        return {
            // Generate a url for a given controller action.
            // Route.action('HomeController@getIndex', [params = {}])
            action : function (name, parameters) {
                parameters = parameters || {};

                return routes.route(name, parameters, routes.getByAction(name));
            },

            // Generate a url for a given named route.
            // Route.route('routeName', [params = {}])
            route : function (route, parameters) {
                parameters = parameters || {};

                return routes.route(route, parameters);
            },

            // Generate a fully qualified URL to the given path.
            // Route.route('url', [params = {}])
            url : function (route, parameters) {
                parameters = parameters || {};

                return routes.url(route, parameters);
            },

            // Generate a html link to the given url.
            // Route.link_to('foo/bar', [title = url], [attributes = {}])
            link_to : function (url, title, attributes) {
                url = this.url(url);

                return getHtmlLink(url, title, attributes);
            },

            // Generate a html link to the given route.
            // Route.link_to_route('route.name', [title=url], [parameters = {}], [attributes = {}])
            link_to_route : function (route, title, parameters, attributes) {
                var url = this.route(route, parameters);

                return getHtmlLink(url, title, attributes);
            },

            // Generate a html link to the given controller action.
            // Route.link_to_action('HomeController@getIndex', [title=url], [parameters = {}], [attributes = {}])
            link_to_action : function(action, title, parameters, attributes) {
                var url = this.action(action, parameters);

                return getHtmlLink(url, title, attributes);
            }

        };

    }).call(this);

    /**
     * Expose the class either via AMD, CommonJS or the global object
     */
    if (typeof define === 'function' && define.amd) {
        define(function () {
            return laroute;
        });
    }
    else if (typeof module === 'object' && module.exports){
        module.exports = laroute;
    }
    else {
        window.Route = laroute;
    }

}).call(this);



// parameterization file
// --------------------

(function () {

	var _tp = (function () {

		return {
		    getState: {
		        'progress': 1,
		        'review': 2,
		        'cancelled': 3,
		        'live': 4,
		        'correction': 5,
		        'confirm': 6,
		        'confirmed': 7,
		        'active': 8,
		        'inactive': 9,
		        'feedback': 10,
		        'complete': 11,
		        'qualified': 12,
		        'removed': 13,
		        'pending': 14,
		        'evaluated': 15,
		        'closed': 16,
		        'rejected': 25,
                'finalized': 29,
                'to_finalize': 30
		    },

			typeEvent: {
		        'mentoring': 1,
		        'call': 2,
		        'meeting': 3
			},

		    thumbs: {
		        'avatar': function () {
		            return 'http://static.tuproyecto.com/images/svg/no-user-image.svg';
		        },
		        'global': function () {
		            return 'http://static.tuproyecto.com/images/svg/no-image.svg';
		        }
		    },

		    product: {
		        'class' : {
		            'product': 1,
		            'reward': 2
		        }
		    },

		    getClassEntrepreneurship: {
		        'idea': 1,
		        'entrepreneurship': 2,
		        'group': 3,
		        'company': 4,
		        'grouptwo': 5
		    },

			getTypeCourseContent: {
				'attachment': 1,
				'article': 2,
				'evaluation': 3,
				'homework': 4
			},

		    getTypeAttachment: {
		        'pdf': 1,
		        'youtube': 2,
		        'flash': 3,
		        'vimeo': 4,
		        'html': 5
		    },

		    getTypeRole: {
		        'platform': 1,
		        'administrator': 2
		    },

		    getTypeModule: {
		        'platform': 1,
		        'landing': 2,
		        'administrator': 3
		    },

		    typePart: {
		        'seller': 1,
		        'purchaser': 2
		    },

		    typeUser: {
		        'person': 1,
		        'entity': 2
		    },

		    typeProgram: {
		        'internal': 1,
		        'external': 2
		    },

            courseOrientation: {
		        'internal': 1,
		        'external': 2
		    },

			typePrivacy: {
				'private': 1,
				'public': 2,
                'hidden': 3
			},

		    orientationProgram: {
		        'entity': 1,
		        'user': 2
		    },

		    getOrientationSpace: {
		        'user': 1,
		        'project': 2
		    },

		    inDocs: [
		        'pdf',
		        'doc',
		        'docx',
		        'xls',
		        'xlsx',
		        'ppt',
		        'pptx',
                'csv',
                'zip',
                'jpg',
                'jpeg',
                'png'
		    ],

		    inVideos: [
		        'swf',
		        'flash',
		        'youtube',
		        'vimeo',
		        'html',
		        'mp4',
		        'webm',
		        'ogg',
		        '3gp',
		        'flv'
		    ],

		    typeQuestionSurvey: {
		        'open': 1,
		        'single': 2,
		        'multiple': 3,
		        'upload': 4,
		        'matriz': 5
		    },

		    classQuestionSurvey: {
		        'visible': 1,
		        'hidden': 2
		    },

		    typeQuestionField: {
		        'singleText': 1,
		        'longText': 2,
		        'number_format': 3,
		        'full_year': 4,
		        'cities': 5,
		        'pass_confirm': 6,
		        'agree_terms': 7,
		        'email': 8,
		        'url': 9,
		        'url_simple': 10,
		        'image': 11,
		        'image_multiple': 12,
		        'attachment': 13,
		        'date': 14,
		        'select': 15,
		        'ciiu': 16,
		        'education_level': 17,
		        'economic_sector': 18,
		        'currency': 19,
		        'single_check': 20,
		        'multiple_check': 21,
		        'phone': 22,
		        'percentage': 23,
		        'integer': 24,
		        'identification': 25
		    },

		    getInstitution: {
				'redcoo': 29,
		        'terpel': 37,
				'innpulsa': 51,
		        'ecopetrol': 53
		    },

		    typeNotify: {
		    	'general': 1,
		    	'friendship': 2
		    },

		    getTypePayment: {
		        'voucher': 2
		    },

		    currencyMasks : {
		    	'cop': 'currency-mask-cop',
		    	'usd': 'currency-mask-usd'
		    },

		    typeItemMentoring: {
		        'mentor': 1,
		        'entrepreneurship': 2
		    },

		    getPhases: {
		        'general': 1,
		        'one_challenge': 134,
		        'two_challenge': 137,
		        'three_challenge': 138,
		        'four_challenge': 139,
		        'challenge_1.2': 150
		    },

		    getProgram: {
		        'invitation_entrepreneurs': 113,
		        'club_best': 115,
		        'award_innova': 121,
		        'participants_only': 122
		    },

		    getStateAgreement: {
                'progress': 1,
                'correction': 5,
		        'confirm': 6,
		        'confirmed': 7 ,
		        'active': 8,
		        'removed': 13,
		        'finalized': 29,
		        'to_finalize': 30
		    },

            getIconTypeAttachment: {
				1: 'fa fa-file-archive-o',
                2: 'fa fa-youtube-play',
                4: 'fa fa-vimeo-square',
			},

			getIconTypeCourseContent: {
				1: 'fa fa-file-text-o',
                2: 'fa fa-newspaper-o',
                3: 'fa fa-file-word-o',
                4: 'fa fa-files-o'
			},

            getFormPaginationType: {
                'questions': 1,
                'groups': 2
            },

			getModule: {
				'calendar': 13,
                'blog': 14,
				'program': 28,
				'course': 24
			},

            getProgramClass: {
                'project': 1,
                'entity': 2
            },

            getRole: {
				'admin': 2,
                'mentor': 7,
                'seller': 14
            },

            messages: {
                typeError: '{file} tiene una extensión inválida. Extensiones válidas {extensions}.',
                sizeError: "{file} es demasiado grande, el tamaño máximo de archivo es {sizeLimit}.",
                minSizeError: "{file} es demasiado pequeño, el tamaño mínimo de archivo es {minSizeLimit}.",
                emptyError: "{file} está vacío, por favor seleccione los archivos nuevamente sin él.",
                noFilesError: "No hay archivos para cargar",
                tooManyItemsError: "Demasiados articulos ({netItems}) sería cargado. Límite de artículo es {itemLimit}.",
                maxHeightImageError: 'La imagen es muy alta.',
                maxWidthImageError: "La imagen es muy amplia.",
                minHeightImageError: "La imagen no es lo suficientemente alta",
                minWidthImageError: "La imagen no es lo suficientemente amplia",
                retryFailTooManyItems: "Error de reintentos - ha alcanzado el límite de su archivo.",
                onLeave: "Los archivos se cargan, si se va ahora, la carga se cancelará.",
                unsupportedBrowserIos8Safari: "Error irrecuperable: este navegador no permite la carga de archivos de ningún tipo debido a errores graves en iOS8 Safari. Utilice iOS8 Chrome hasta que Apple resuelva estos problemas."
            },

			getResource: {
				professions: 1
			}
		};

	}).call(this);


	/**
	* Expose the class either via AMD, CommonJS or the global object
	*/
	if (typeof define === 'function' && define.amd) {
		define(function () {
		    return _tp;
		});
	}
	else if (typeof module === 'object' && module.exports){
		module.exports = _tp;
	}
	else {
		window._tp = _tp;
	}

}).call(this);

/**
* Class AdvisoryModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.AdvisoryModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('mentoria.mentores.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {

        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class AgreementModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.AgreementModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.index') );
        },
        idAttribute: 'codigo_acuerdo_compra',
        defaults: {
        	//
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ArticleModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ArticleModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('contenido.index') );
        },
        idAttribute: 'codigo_contenido',
        defaults: {
            'nombre_contenido': '',
            'imagen_contenido': '',
            'texto_contenido' : '',
            'resumen_contenido': '',
            'url_contenido': '',
            'imagen_contenido': '',
            'fuente_contenido': '',
            'landing_contenido': '',
            'privacidad_contenido': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class AssignmentModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.AssignmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('asignacion.index') );
        },
        idAttribute: 'codigo_asignacion_jurado',
        defaults: {
            'codigo_registro_fase_usuario': 0,
            'codigo_convocatoria': 0,
            'nombre_usuario': '',
            'fecha_asignacion_jurado': '',
            'nombre_estado': '',
            'correo_electronico': '',
            'fecha_evaluacion_jurado': '',
            'lugar_evaluacion_jurado': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        }
    });

})(this, this.document);

/**
* Class AttachmentModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.AttachmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('adjunto.index') );
        },
        idAttribute: 'codigo_adjunto',
        defaults: {
        	//
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class CategoryProductModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CategoryProductModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('categoriaproducto.index') );
        },
        idAttribute: 'codigo_categoria_prod_insti',
        defaults: {
            'codigo_categoria_producto': 0,
            'nombre_categoria_producto': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class CategoryProgramModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CategoryProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.categoria.index') );
        },
        idAttribute: 'codigo_categoria_proceso',
        defaults: {
            'nombre_categoria_proceso': '',
            'descripcion_categoria_proceso' : ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ChannelModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ChannelModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('comunidad.canal.index') );
        },
        idAttribute: 'codigo_canal',
        defaults: {
            'codigo_estado': '',
            'codigo_institucion': '',
            'nombre_canal': '',
            'descripcion_canal': '',
            'canal_abierto': '',
            'canal_defecto': '',
            'tipo_canal': '',
            'codigo_categoria_canal': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ChannelCategoryModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ChannelCategoryModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('comunidad.categoria.index') );
        },
        idAttribute: 'codigo_categoria_canal',
        defaults: {
            'nombre_categoria_canal': '',
            'codigo_estado': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ChannelContentModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ChannelContentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('contenidocanal.index') );
        },
        idAttribute: 'codigo_contenido_canal',
        defaults: {
        	//
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class CommitmentModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CommitmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.fase.compromiso.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
            'codigo_carta_compormiso_compra': 0,
            'codigo_usuario': 0,
            'codigo_estado': 0,
            'fecha_carta_compormiso_compra': '',
            'nombre_empresa': '',
            'nombre_representante_legal': '',
            'apellidos_representante_legal': '',
            'identificacion_rep_legal': 0,
            'ciudad_expedicion_id_rep_legal': '',
            'ciudad_empresa': '',
        	'nit_empresa': 0,
            'tipo_usuario': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class CourseModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CourseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('curso.index') );
        },
        idAttribute: 'codigo_curso',
        defaults: {
            'nombre_curso': '',
            'descripcion_curso': '',
            'fecha_apertura_curso': '',
            'fecha_cierre_curso': '',
            'codigo_categoria_curso': '',
            'imagen_curso' : '',
            'codigo_orientacion_curso': '',
            'codigo_privacidad_contenido': '',
            'tipo_curso': '',
            'url_curso': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class CourseContentModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CourseContentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('curso.tema.contenido.index') );
        },
        idAttribute: 'codigo_contenido_curso',
        defaults: {
        	'titulo_contenido_curso': '',
        	'direccion_adjunto': '',
        	'tipo_contenido_curso': '',
        	'codigo_tipo_adjunto': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class CourseThemeModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.CourseThemeModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('curso.tema.index') );
        },
        idAttribute: 'codigo_tema_curso',
        defaults: {
        	'codigo_estado': '',
        	'nombre_tema_curso': '',
        	'objetivo_tema_curso': '',
        	'url_tema_curso': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class DiscussionCommentModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.DiscussionCommentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('discusion.comentario.index') );
        },
        idAttribute: 'codigo_comentario',
        defaults: {
            'codigo_discucion': 0,
            'texto_comentario': '',
            'imagen_usuario': '',
            'nickname_usuario': '',
            'contador_like': 0,            
            'fecha_comentario': '',
            'hora_comentario': '',
            'srcparams': '',
            'nombre_usuario': '',
            'owner': false,
            'id_comentario': 0,
            'url_profile': ''
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){

        },
    });

})(this, this.document);

/**
* Class DiscussionMentorModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.DiscussionMentorModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('mentoria.discusion.index') );
        },
        idAttribute: 'codigo_discucion',
        defaults: {
            codigo_usuario: 0,
            contador_comentarios_discucion: 0,
            contador_like: 0,
            fecha_discusion: '',
            imagen_usuario: '',
            nickname_usuario: '',
            nombre_usuario: '',
            texto_discucion: ''
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){

        },
    });

})(this, this.document);

/**
* Class DiscussionSaleAgreementModel extends of Backbone Model
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.DiscussionSaleAgreementModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.transacciones.discusion.index') );
        },
        idAttribute: 'codigo_discucion',
        defaults: {
            'id_discucion': 0,
            'codigo_estado': 0,
            'codigo_usuario': 0,
            'texto_discucion': '',
            'contador_comentarios_discucion': 0,
            'contador_like': 0,
            'nickname_usuario': '',
            'imagen_usuario': '',
            'nombre_usuario': '',
            'fecha_discusion': '',
            'srcparams': '',
            'url_profile': '',
            'origin': '',
            'url_discusion': ''
        }
    });

})(this, this.document);

/**
* Class DocumenterModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.DocumenterModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.fase.documentador.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EvaluationModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EvaluationModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evaluacion.index') );
        },
        idAttribute: 'codigo_evaluacion_emprendimiento',
        defaults: {
            'nombre_evaluacion_emprendimiento': '',
            'descripcion_evaluacion_emprendimiento': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EvaluationAssignmentModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EvaluationAssignmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evaluacion.asignacion.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
            // 
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){
            
        }
    });

})(this, this.document);

/**
* Class EvaluationPurchaseModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EvaluationPurchaseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.transacciones.evaluacion.index') );
        },
        idAttribute: 'codigo_evaluacion_compra',
        defaults: {
            'codigo_compra' : '',
            'cometario_evaluacion_compra': '',
            'itemsevaluacion': [],
            'answers': [],
            'entregables': []
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EventModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EventModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evento.index') );
        },
        idAttribute: 'codigo_evento',
        defaults: {
            'nombre_evento': '',
            'descripcion_evento': '',
            'fecha_evento': '',
            'lugar_evento': '',
            'hora_inicio_evento' : '',
            'hora_fin_evento': '',
            'codigo_calendario': '',
            'fecha_fin_evento': '',
            'codigo_ciudad': '',
            'url_evento_organizador': '',
            'codigo_privacidad_contenido': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EventOrganizerModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.EventOrganizerModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('evento.organizador.index') );
        },
        idAttribute: 'codigo_organizador_evento',
        defaults: {
            nombre_patrocinador: '',
            codigo_patrocinador: '',
            codigo_evento: ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class FormModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.FormModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.index') );
        },
        idAttribute: 'codigo_encuesta',
        defaults: {
            'nombre_encuesta': '',
            'descripcion_encuesta': '',
            'imagen_encuesta': '',
            'label_boton_finalizar_encuesta' : '',
            'resumen_contenido': '',
            'color_fondo_encuesta': '',
            'color_encuesta': '',
            'respuesta_encuesta': '',
            'tipo_paginacion_encuesta': '',
            'codigo_version_encuesta': '',
            'paginacion_encuesta': '',
            'versions': []
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class FormQuestionModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.FormQuestionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.pregunta.index') );
        },
        idAttribute: 'codigo_pregunta_encuesta',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class FormQuestionGroupModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.FormQuestionGroupModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.grupo.index') );
        },
        idAttribute: 'codigo_grupo_pregunta_encuesta',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class FormVersionModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.FormVersionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.version.index') );
        },
        idAttribute: 'codigo_version_encuesta',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ForumCategoryModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ForumCategoryModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('foro.categoria.index') );
        },
        idAttribute: 'codigo_categoria_foro',
        defaults: {
            'nombre_categoria_foro': null
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class IndustryModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.IndustryModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('entidad.industria.index') );
        },
        idAttribute: 'codigo_categoria_proyecto',
        defaults: {
            'nombre_categoria_proyecto': '',
            'descripcion_categoria_proyecto': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class MarketplaceAssignmentModel extends of Backbone Model
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MarketplaceAssignmentModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.asignaciones.index') );
        },
        idAttribute: 'codigo_asignacion_mp',
        defaults: {
            'codigo_registro_fase_usuario' : 0,
            'fecha_asignacion_mp' : '',
            'nombre_usuario' : '',
            'correo_electronico' : '',
            'codigo_estado' : null,
            'nombre_estado' : 0,
            'codigo_registro_fase_usuario' : 0
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * Validate attributes
        * @param Object attrs
        * @param Object opts
        */
        validate: function(attrs, opts) {
            // if (!attrs.codigo_asignacion_mp) {
            //     return "El codigo de la asignación no esta asignado";
            // }
        }
    });

})(this, this.document);

/**
* Class MarketplaceAssignmentModel extends of Backbone Model
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MarketplaceVoucherModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.vouchers.index') );
        },
        idAttribute: 'codigo_detalle_voucher',
        defaults: {
            'nombre_usuario' : '',
            'correo_electronico' : '',
            'nombre_entidad' : '',
            'valor_detalle_voucher' : 0,
            'saldo_detalle_voucher' : 0,
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },
    });

})(this, this.document);

/**
* Class MentorModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MentorModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('mentoria.index') );
        },
        idAttribute: 'codigo_asesoria',
        defaults: {
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class MenuModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.MenuModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('menu.index') );
        },
        idAttribute: 'codigo_menu_institucion',
        defaults: {
            'codigo_menu': 0,
            'nombre_item_menu': '',
            'tipo_enlace_menu_institucion': '',
            'menu_padre': '',
            'icono_menu_item': '',
            'ruta_menu_institucion': '',
            'descripcion_menu_item': '',
            'tipo_menu_institucion': 0 
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);
/**
* Class ModulePermissionModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ModulePermissionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('rol.permiso.index') );
        },
        idAttribute: 'codigo_permiso_modulo',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class NotificationOutputModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.NotificationOutputModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('notificacion.output.index') );
        },
        idAttribute: 'codigo_muro',
        defaults: {
            //
        }
    });

})(this, this.document);

/**
* Class OccupationModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.OccupationModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('usuario.ocupacion.index') );
        },
        idAttribute: 'codigo_ocupacion_persona',
        defaults: {
            'nombre_ocupacion_persona': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class OptionQuestionModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.OptionQuestionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('formulario.pregunta.opcion.index') );
        },
        idAttribute: 'codigo_opcion_encuesta',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class OrganizerModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.OrganizerModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('patrocinador.index') );
        },
        idAttribute: 'codigo_patrocinador',
        defaults: {
            'nombre_evento': '',
            'imagen_patrocinador': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ParticipantProgramModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ParticipantProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.usuario.index') );
        },
        idAttribute: 'codigo_registro_fase_usuario',
        defaults: {
            'nombre_usuario': '',
            'imagen_usuario': '',
            'correo_electronico': '',
            'nombre_entidad': '',
            'codigo_orientacion_convocatoria': 0,
            'visualizacion_usuario': false,
            'codigo_convocatoria': 0,
            'codigo_registro_fase_usuario': 0,
            'total_evaluation': 0,
            'codigo_usuario': 0,
            'approved': false,
            'codigo_estado': 0
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){
            
        }
    });

})(this, this.document);

/**
* Class PhaseModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.PhaseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.fase.index') );
        },
        idAttribute: 'codigo_fase',
        defaults: {
            'nombre_fase': '',
            'codigo_evaluacion_emprendimiento': '',
            'codigo_privacidad_contenido': '',
            'descripcion_fase': '',
            'fase_cancelacion': '',
            'fase_entidad_editable': '',
            'fase_registro': '',
            'fecha_fin_fase': '',
            'fecha_inicio_fase': '',
            'rango_inferior_evaluacion': '',
            'rango_superior_evaluacion': '',
            'resumen_fase': '',
            'url_fase': '',
            'asignacion_especialidad': '',
            'numero_maximo_evaluadores': '',
            'edicion_formulario_registro': '',
            'fecha_edicion_formulario_registro': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ProductModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProductModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.index') );
        },
        idAttribute: 'codigo_producto',
        defaults: {
            'nombre_producto' : '',
            'nombre_estado' : ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class ProfessionModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProfessionModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('usuario.profesion.index') );
        },
        idAttribute: 'codigo_profesion_persona',
        defaults: {
            'nombnre_profesion_persona': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ProfessionChannelModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProfessionChannelModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('comunidad.canal.profesion.index') );
        },
        idAttribute: 'codigo_vinculo_canal',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ProgramModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.index') );
        },
        idAttribute: 'codigo_convocatoria',
        defaults: {
            'url_convocatoria': '',
            'nombre_convocatoria' : '',
            'imagen_convocatoria' : '',
            'banner_convocatoria' : '',
            'contador_inscritos' : 0,
            'descripcion_convocatoria' : '',
            'resumen_convocatoria' : '',
            'tipo_convocatoria': '',
            'url_externa_convocatoria': '',
            'terminos_convocatoria' : '',
            'politicas_convocatoria' : '',
            'codigo_orientacion_convocatoria': 0,
            'fecha_cierre_registro': '',
            'fecha_cierre_convocatoria': '',
            'texto_boton': '',
            'permanente_convocatoria': '',
            'visualizacion_usuario': '',
            'evaluacion_convocatoria': '',
            'fases' : [],
            'documentos' : [],
            'registered': false,
            'registered_entity': false,
            'opened': false,
            'codigo_estado': 0,
            'contador_like': 0,
            'srcparams': '',
            'userentitys': [],
            'type_user': 0,
            'url_encuesta': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ProjectModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProjectModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('entidad.index') );
        },
        idAttribute: 'id',
        defaults: {
            'text': ''
            // 'descripcionetapa_proyecto': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ProjectStageModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ProjectStageModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('entidad.etapa.index') );
        },
        idAttribute: 'codigo_etapa_proyecto',
        defaults: {
            'nombre_etapa_proyecto': '',
            'descripcionetapa_proyecto': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class EvaluationPurchaseModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.PurchaseModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('marketplace.compra.index') );
        },
        idAttribute: 'codigo_compra',
        defaults: {
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ParticipantProgramModel extend of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ReportProgramModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('convocatoria.reporte.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {
            'visualizacion_usuario': ''        
        },

        /**
        * Constructor Method
        */
        initialize: function(attrs, opts){
            
        }
    });

})(this, this.document);

/**
* Class ResultEvaluationModel of Backbone Model
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.ResultEvaluationModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('resultadoevaluacion.index') );
        },
        idAttribute: 'codigo_resultado_evaluacion',
        defaults: {
            'comentario_resultado_evaluacion': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {
            
        }
    });

})(this, this.document);

/**
* Class RoleModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.RoleModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('rol.index') );
        },
        idAttribute: 'id',
        defaults: {
            'title': '',
            'description': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class RoleUserModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.RoleUserModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('usuario.rol.index') );
        },
        idAttribute: 'id',
        defaults: {
            'title': '',
            'description': ''
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class UserModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.UserModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('usuario.index') );
        },
        idAttribute: 'codigo_usuario',
        defaults: {
            'nombre_usuario': '',
            'codigo_ciudad': '',
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class UserChannelModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.UserChannelModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('comunidad.canal.usuario.index') );
        },
        idAttribute: 'codigo_canal_usuario',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class UserRoleModel of Backbone Model
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.UserRoleModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('rol.usuario.index') );
        },
        idAttribute: 'id',
        defaults: {
            //
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class VoucherModel of Backbone Model
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

     app.VoucherModel = Backbone.Model.extend({

        urlRoot: function () {
            return window.Misc.urlFull( Route.route('voucher.index') );
        },
        idAttribute: 'codigo_voucher',
        defaults: {
            'access_key': false
        },

        /**
        * Constructor Method
        * @param Object attrs, model attributes
        * @param Object opts, model Options
        */
        initialize: function(attrs, opts){
            //
        },

        /**
        * validate attributes model in the change
        * @param Object. modified attributes model
        */
        validate: function (attrs) {

        }
    });

})(this, this.document);

/**
* Class ArticleList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @danielo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ArticleList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('contenido.index') );
        },
        model: app.ArticleModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.AssignmentList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('asignacion.index') );
        },
        model: app.AssignmentModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);
/**
* Class AttachmentList of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.AttachmentList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('adjunto.index') );
        },
        model: app.AttachmentModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
            //
        },

   });

})(this, this.document);

/**
* Class CategoriesProgramList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CategoriesProgramList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('convocatoria.categoria.index') );
        },
        model: app.CategoryProgramModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);


//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CategoryProductsList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('categoriaproducto.index') );
        },
        model: app.CategoryProductModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);

/**
* Class ChannelProfessionsList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ChannelProfessionsList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('comunidad.canal.profesion.index') );
        },
        model: app.ProfessionChannelModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ChannelsContentList of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ChannelsContentList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('contenidocanal.index') );
        },
        model: app.ChannelContentModel,

        /**
        * Constructor Method
        */
        initialize : function(){
            //
        },

   });

})(this, this.document);

/**
* Class CourseContentList of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CourseContentList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('curso.tema.contenido.index') );
        },
        model: app.CourseContentModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
            //
        },

   });

})(this, this.document);

/**
* Class CourseList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CourseList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('curso.index') );
        },
        model: app.CourseModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class CourseThemeList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.CourseThemeList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('curso.tema.index') );
        },
        model: app.CourseThemeModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class DiscussionCommentsList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

	app.DiscussionCommentsList = Backbone.PageableCollection.extend({

		mode: 'server',
		url: function (){
		   return window.Misc.urlFull( Route.route('discusion.comentario.index') );
		},
		model: app.DiscussionCommentModel,

		state: {
			firstPage: 0,
			pageSize: 15 //number of records to show by page
		},

		queryParams: {
			totalPages: null,
			totalRecords: null,
			pageSize: "limit",
			currentPage: null,
			offset: function () { return this.state.currentPage * this.state.pageSize; }
		},

		/**
		* Constructor Method
		*/
		initialize : function(){
		},

		/**
		* order by
		*/
		comparator: function(){
			// ordenamos por el atributo nombre
			// return cliente.get('nombre');
		},

		/**
		* parse state of the paginator collection
		*/
		parseState: function (resp, queryParams, state, options) {
			return {totalRecords: resp.total_entries};
		},

		/**
		* Return all the posts
		* @param Object resp, response of the server
		*/
		parseRecords: function (resp) {
			return resp.items;
		}
   });

})(this, this.document);

/**
* Class DiscussionMentoringList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

	app.DiscussionMentoringList = Backbone.PageableCollection.extend({

		mode: 'server',
		url: function (){
		   return window.Misc.urlFull( Route.route('mentoria.discusion.index') );
		},
		model: app.DiscussionMentorModel,

		state: {
			firstPage: 0,
			pageSize: 15 //number of records to show by page
		},

		queryParams: {
			totalPages: null,
			totalRecords: null,
			pageSize: "limit",
			currentPage: null,
			offset: function () { return this.state.currentPage * this.state.pageSize; }
		},

		/**
		* Constructor Method
		*/
		initialize : function(){
		},

		/**
		* order by
		*/
		comparator: function(){
			// ordenamos por el atributo nombre
			// return cliente.get('nombre');
		},

		/**
		* parse state of the paginator collection
		*/
		parseState: function (resp, queryParams, state, options) {
			return {totalRecords: resp.total_entries};
		},

		/**
		* Return all the posts
		* @param Object resp, response of the server
		*/
		parseRecords: function (resp) {
			return resp.items;
		}
   });

})(this, this.document);

/**
* Class DiscussionSaleAgreementList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

	app.DiscussionSaleAgreementList = Backbone.PageableCollection.extend({

		mode: 'server',
		url: function (){
		   return window.Misc.urlFull( Route.route('marketplace.transacciones.discusion.index') );
		},
		model: app.DiscussionSaleAgreementModel,

		state: {
			firstPage: 0,
			pageSize: 15 //number of records to show by page
		},

		queryParams: {
			totalPages: null,
			totalRecords: null,
			pageSize: "limit",
			currentPage: null,
			offset: function () { return this.state.currentPage * this.state.pageSize; }
		},

		/**
		* Constructor Method
		*/
		initialize : function(){
		},

		/**
		* parse state of the paginator collection
		*/
		parseState: function (resp, queryParams, state, options) {
			return {totalRecords: resp.total_entries};
		},

		/**
		* Return all the posts
		* @param Object resp, response of the server
		*/
		parseRecords: function (resp) {
			return resp.items;
		}
   });

})(this, this.document);

/**
* Class EvaluationAssignmentList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EvaluationAssignmentList = Backbone.PageableCollection.extend({

        mode: 'server',
        url: function (){
           return window.Misc.urlFull( Route.route('evaluacion.asignacion.index') );
        },
        model: app.EvaluationAssignmentModel,

        state: {
            firstPage: 0,
            pageSize: 20 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        comparator: function(){
            // ordenamos por el atributo nombre
            // return cliente.get('nombre');
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class EvaluationList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EvaluationList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('evaluacion.index') );
        },
        model: app.EvaluationModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class EventOrganizersList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.EventOrganizersList = Backbone.Collection.extend({
        url: function () {
            return window.Misc.urlFull( Route.route('evento.organizador.index') );
        },
        model: app.EventOrganizerModel
   });

})(this, this.document);

/**
* Class FormQuestionGroupsList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.FormQuestionGroupsList = Backbone.Collection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('formulario.grupo.index') );
        },
        model: app.FormQuestionGroupModel,
        state: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);

/**
* Class FormQuestionsList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.FormQuestionsList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('formulario.pregunta.index') );
        },
        model: app.FormQuestionModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class FormVersionsList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.FormVersionsList = Backbone.Collection.extend({
        url: function () {
            return window.Misc.urlFull( Route.route('formulario.version.index') );
        },
        model: app.FormVersionModel
   });

})(this, this.document);

/**
* Class ForumCategoriesList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ForumCategoriesList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('foro.categoria.index') );
        },
        model: app.ForumCategoryModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class IndustriesList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.IndustriesList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('entidad.industria.index') );
        },
        model: app.IndustryModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class MarketplaceAssignmentList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.MarketplaceAssignmentList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('marketplace.asignaciones.index') );
        },
        model: app.MarketplaceAssignmentModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.MenuList = Backbone.Collection.extend({

        url: function () {
        	return window.Misc.urlFull( Route.route('menu.index') );
        },
        model: app.MenuModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);
/**
* Class ModulePermissionsList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ModulePermissionsList = Backbone.Collection.extend({
        url: function () {
            return window.Misc.urlFull( Route.route('rol.permiso.index') );
        },
        model: app.ModulePermissionModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        },
   });

})(this, this.document);

/**
* Class OcupationsList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.OcupationsList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('usuario.ocupacion.index') );
        },
        model: app.OccupationModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class OptionsQuestionList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.OptionsQuestionList = Backbone.Collection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('formulario.pregunta.opcion.index') );
        },
        model: app.OptionQuestionModel,
        state: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);

/**
* Class ParticipantProgramList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ParticipantProgramList = Backbone.PageableCollection.extend({

        mode: 'server',
        url: function (){
           return window.Misc.urlFull( Route.route('convocatoria.usuario.index') );
        },
        model: app.ParticipantProgramModel,

        state: {
            firstPage: 0,
            pageSize: 20 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        comparator: function(){
            // ordenamos por el atributo nombre
            // return cliente.get('nombre');
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProductList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProductList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('marketplace.index') );
        },
        model: app.ProductModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProfessionsList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProfessionsList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('usuario.profesion.index') );
        },
        model: app.ProfessionModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProgramPhasesList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProgramPhasesList = Backbone.Collection.extend({

        url: function() {
            return window.Misc.urlFull( Route.route('convocatoria.fase.index') );
        },
        model: app.PhaseModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProgramList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProgramList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('convocatoria.index') );
        },
        model: app.ProgramModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * order by
        */
        // comparator: function(){
        // },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProjectsList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProjectsList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('entidad.index') );
        },
        model: app.ProjectStageModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ProjectStagesList extend of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ProjectStagesList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function() {
            return window.Misc.urlFull( Route.route('entidad.etapa.index') );
        },
        model: app.ProjectStageModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class PurchasesList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.PurchasesList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('marketplace.compra.index') );
        },
        model: app.PurchaseModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.ResultEvaluationList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('resultadoevaluacion.index') );
        },
        model: app.ResultEvaluationModel,

        /**
        * Constructor Method
        */
        initialize : function(){
        }
   });

})(this, this.document);

/**
* Class RolesUserList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.RolesUserList = Backbone.Collection.extend({

        url: function () {
            return window.Misc.urlFull( Route.route('usuario.rol.index') );
        },
        model: app.RoleUserModel,

        /**
        * Constructor Method
        */
        initialize : function() {
            //
        }
   });

})(this, this.document);

/**
* Class UsersChannelList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.UsersChannelList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('comunidad.canal.usuario.index') );
        },
        model: app.UserChannelModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class UsersRoleList extends of Backbone Collection
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function (window, document, undefined) {

    app.UsersRoleList = Backbone.PageableCollection.extend({
        mode: 'server',
        url: function () {
            return window.Misc.urlFull( Route.route('rol.usuario.index') );
        },
        model: app.UserRoleModel,
        state: {
            firstPage: 0,
            pageSize: 15 //number of records to show by page
        },

        queryParams: {
            totalPages: null,
            totalRecords: null,
            pageSize: "limit",
            currentPage: null,
            offset: function () { return this.state.currentPage * this.state.pageSize; }
        },

        /**
        * Constructor Method
        */
        initialize : function(){
        },

        /**
        * parse state of the paginator collection
        */
        parseState: function (resp, queryParams, state, options) {
            return {totalRecords: resp.total_entries};
        },

        /**
        * Return all the posts
        * @param Object resp, response of the server
        */
        parseRecords: function (resp) {
            return resp.items;
        }
   });

})(this, this.document);

/**
* Class ChannelContentView  of Backbone
* @author TuProyecto || @dropecamargo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelContentView = Backbone.View.extend({
        template: _.template( ($('#multiselect-channel-content-tpl').html() || '') ),
		events: {
            //
		},
        parameters:{
            dataFilter:{}
        },

        /**
        * Constructor Method
        */
		initialize: function(opts) {

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            //Init attributes
            this.collection = new app.ChannelsContentList();

            var data = {
                tipo_contenido: this.parameters.tipo_contenido,
                id_contenido: this.parameters.id_contenido
            }

            this.collection.fetch({data: data ,reset: true});

            // Events Listener
            this.listenTo( this.collection, 'reset', this.render );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
		},

        render: function () {
            var attributes = {};
            attributes.channels = this.collection.toJSON();
            attributes.id_contenido = this.parameters.id_contenido;
            attributes.tipo_contenido = this.parameters.tipo_contenido;

            this.$el.html( this.template(attributes) );
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // to fire plugins
            if(typeof window.initComponent.multiselectTrigger == 'function' ){
                window.initComponent.multiselectTrigger();
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },
    });


})(jQuery, this, this.document);

/**
* Class ConfirmWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ConfirmWindow = Backbone.View.extend({

        el: '#modal-base-confirm-tp',
        parameters: {
            template: _.template( ($('#project-confirm-remove-tpl').html() || '') ),
            titleConfirm: '',
            onConfirm: null,
            callBack: null,
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {
            this.setElement(this.el);

            var attributes = {};

            // extend attributes confirm window
            if( this.modal instanceof Backbone.Model ) _.extend(attributes, this.modal.toJSON(), this.parameters.dataFilter);

            // delegate events
			this.stopListening();
			this.undelegateEvents();
			this.$el.off('click');
			this.delegateEvents({
				'click .confirm-action': 'onConfirm'
			});

            // Change modal title and content
            this.$el.find('.content-modal').html( this.model instanceof Backbone.Model && typeof this.parameters.template == 'function' ?
                this.parameters.template(this.model.toJSON())
                : ( typeof this.parameters.template == 'function' ? this.parameters.template({}) : this.parameters.template) );
            this.$el.find('.inner-title-modal').html( this.parameters['titleConfirm'] );
            this.$el.modal("show");


            return this;
        },

        /**
        * Project Close Confirm
        */
        onConfirm: function (e) {

            e.preventDefault();
            var _this = this;

            this.$el.modal('hide');

            if( typeof this.parameters.onConfirm == 'function' ) {
                this.parameters.onConfirm.call(this, this.parameters.dataFilter );
            }else {
                this.model.destroy({
                    processData: true,
                    wait: true,
                    data: _.extend({ '_token': $('meta[name="csrf-token"]').attr('content')}, this.parameters.dataFilter),
                    success: function(model, resp) {
                        resp || (resp = {});

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if( _.isObject( resp.errors ) ) {

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                 listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        };
                        _.extend( _this.configAlert, config );

                        if( resp.success ){
                            if( typeof _this.parameters.callBack == 'function' ) _this.parameters.callBack.call(_this, true, resp, _this.parameters.dataFilter);
                        }else{
                            window.Misc.showAlertBox( _this.configAlert );
                            if( typeof _this.parameters.callBack == 'function' ) _this.parameters.callBack.call(_this, false, resp, _this.parameters.dataFilter);
                        }
                    }
                });
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class CourseContentWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseContentWindow = Backbone.View.extend({

        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
            'change .data-option': 'onChangeTypeCourseContent',
            'change .type-attachment': 'onChangeTypeAttachment'
		},
        parameters: {
            template: _.template( ($('#form-modal-tpl').html() || '') ),
            dataFilter: { },
            data: { },
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render', 'onReadyFile', 'onCompleteLoadFile');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );


            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {

            this.setElement(this.el);

            var attributes = {};

            // extend attributes confirm window
            if( this.model instanceof Backbone.Model ) _.extend(attributes, this.model);

            // Change modal text and content
            this.$el.find('.content-modal').html(this.parameters.template(this.model.toJSON()));

            if( !_.isUndefined(this.model.id) ){
                this.optionTypeCourseContent( this.model.get('tipo_contenido_curso') );
                this.optionTypeAttachment( this.model.get('codigo_tipo_adjunto') );
            }

            this.$el.modal("show");

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();
        },

        /*
        * Value selected data option
        */
        optionTypeCourseContent: function (param) {

            var dataOption = this.$el.find('#course-content-type');

            if(param == window._tp.getTypeCourseContent['attachment']){
                var templateAttachment = _.template( ($('#attachment-type-tpl').html() || '') );
                dataOption.html( templateAttachment(this.model.toJSON()) );
            }

            if(param == window._tp.getTypeCourseContent['article']){
                var templateArticle = _.template( ($('#article-tpl').html() || '') );
                dataOption.html( templateArticle(this.model.toJSON()) );
                ReactDOM.render(React.createElement(ProjectEditor, {
                    content: this.model,
                    formCreate: this.$formModal,
                    value: this.model.get('descripcion_contenido_curso'),
                    nameField: "descripcion_contenido_curso",
                    column: "col-md-12",
                    previewHide: true,
                    textHeight: 350
                }, null), document.getElementById('course-content-project-editor'));
            }

            if(param == window._tp.getTypeCourseContent['evaluation']){
                var templateEvaluation = _.template( ($('#evaluation-tpl').html() || '') );
                dataOption.html( templateEvaluation(this.model.toJSON()) );
            }

            if(param == window._tp.getTypeCourseContent['homework']){
                var templateHomework = _.template( ($('#homework-tpl').html() || '') );
                dataOption.html( templateAttachmentFile(this.model.toJSON()) );
            }

            if( !_.isUndefined(this.model.id) ){
                this.$el.find('#tipo_contenido_curso').attr("disabled", true);
                this.optionTypeAttachment( this.model.get('codigo_tipo_adjunto') );
                this.$el.find('input[name=descripcion_contenido_curso]').val( this.model.get('descripcion_contenido_curso') );
            }
        },

        /*
        * Value selected data option event
        */
        onChangeTypeCourseContent: function (e) {
            e.preventDefault();
            var optionChange = $(e.target).find('option:selected').val();
            this.optionTypeCourseContent(optionChange);
        },

        /*
        * Value selected attachment type
        */
        optionTypeAttachment: function (param) {
            var attachmentType = this.$el.find('#attachment-type');

            if(param == window._tp.getTypeAttachment['youtube'] || param == window._tp.getTypeAttachment['vimeo']){
                var templateAttachmentVideo = _.template( ($('#attachment-type-video-tpl').html() || '') );
                attachmentType.html( templateAttachmentVideo(this.model.toJSON()) );
            }

            if(param == window._tp.getTypeAttachment['pdf']){
                var templateAttachmentFile = _.template( ($('#attachment-type-file-tpl').html() || '') );
                attachmentType.html( templateAttachmentFile(this.model.toJSON()) );
                this.$uploaderFile = this.$('#attachment-course-themes');

                // render uploader plugin
                this.renderUploaderFile();
            }
        },

        /*
        * Value selected attachment type event
        */
        onChangeTypeAttachment: function (e) {
            e.preventDefault();

            var optionChange = $(e.target).find('option:selected').val();
            this.optionTypeAttachment(optionChange);
        },

        // ==============================================
		//           start attachment uploader
		// ==============================================
		/**
		* render files uploader
		*/
		renderUploaderFile: function () {
			var _this = this;

			this.$uploaderFile.fineUploader({
				debug: false,
				template: 'qq-attachments-template',
				request: {
					inputName: 'file',
					endpoint: window.Misc.urlFull(Route.route('file.upload')),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content'),
					}
				},
				thumbnails: {
					placeholders: {
						waitingPath: window.Misc.urlFull('img/waiting-generic.png'),
						notAvailablePath: window.Misc.urlFull('img/not_available-generic.png')
					}
				},
				autoUpload: true,
				multiple: false,
				validation: {
					allowedExtensions: window._tp.inDocs,
					itemLimit: 0,
					stopOnFirstInvalidFile: false,
					sizeLimit: (8 * 1024) * 1024 // 8 MB = (8 * 1024) * 1024 bytes
				},
				// Events handlers
				callbacks: {
					onSubmitted: _this.onReadyFile,
					onComplete: this.onCompleteLoadFile,
                    onStatusChange: function (id, oldStatus, newStatus) {

                        if(newStatus == qq.status['UPLOAD_SUCCESSFUL']) {

                            window.setTimeout(function () {
                                var $itemFile = _this.$uploaderFile.fineUploader('getItemByFileId', id);
                            }, 500);
                        }
                    }
				},
				dragAndDrop: {
					extraDropzones: []
				},
                text: {
                    fileInputTitle: 'Carga un archivo',
                    failUpload: 'La carga falló',
                    paused: 'Pausado',
                    waitingForResponse: 'Procesando...'
                },
                messages: window._tp.messages,
				showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		},

        /**
        * when the file is put over loader
        * @param Number id
        * @param String name
        */
        onReadyFile: function (id, name) {
        	this.ready();
        },

        /**
		* complete upload of file
		* @param Number id
		* @param Strinf name
		* @param Object resp
		*/
		onCompleteLoadFile: function (id, name, resp) {

            this.$('[name="direccion_adjunto"]').val(resp.file_path);
		},

        /**
		* when item was loaded
        * @param $itemFile Element
        * @param fileObj Object
		*/
		itemWasLoaded: function ($itemFile, fileObj) {

			$itemFile.find('.preview-link').attr('href', fileObj.direccion_adjunto);
		},

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );
                 _.extend(data, this.parameters.data);

            this.model.save(data, {wait: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );

                        }else{
                            window.Misc.showAlertBox( confCrop );
                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class DeliverablesWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DeliverablesWindow = Backbone.View.extend({

        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
		},
        parameters: {
            template: _.template( ($('#comment-refused-deliverables-tpl').html() || '') ),
            templateApprove: _.template( ($('#comment-approve-deliverables-tpl').html() || '') ),
            dataFilter: { },
            data: { },
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };


            this.listenTo( this.model, 'request', this.loadSpinner );
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = {},
                title = 'Aceptación de entregables',
                paramsTemplate = this.parameters.templateApprove(this.model.toJSON());

            // extend attributes confirm window
            if( this.model instanceof Backbone.Model ) _.extend(attributes, this.model);

            // Change modal text and content
            if(this.parameters.data['refused_deliverables']){
                title = 'Devolución de entregables';
                paramsTemplate = this.parameters.template(this.model.toJSON());
            }

            this.$el.find('.modal-title').text( title );
            this.$el.find('.content-modal').html( paramsTemplate );

            this.$el.modal("show");

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$formModal );
        },

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );
                 _.extend(data, this.parameters.data);

            this.model.save(data, {wait: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$formModal,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );

                        }else{
                            window.Misc.showAlertBox( confCrop );
                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class FilterData extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.FilterData = Backbone.View.extend({

		className: 'block-filters-choice',
		events: {
			'change select.change-choice': 'onChoice',
			'change .check-filter': 'onChecked',
			'keydown .keyup-search': 'onSearchName',
			'click .clean-filters': 'onCleanFilters',
            'click .btn-search': 'onSearchName'
		},
		parameters: {
			nameForm: '',
			dataFilter: {},
			callBackFilter: null
		},
		searching: false,
		oldXhr: false,

		/**
		* Constructor Method
		*/
		initialize: function(opts) {

			if(opts !== undefined && _.isObject(opts.parameters))
				this.parameters = _.extend({}, this.parameters, opts.parameters);

			//Init Attributes
			this.$formFilter = this.$(this.parameters.nameForm);

			// delegate events
			this.events['submit '+ this.parameters.nameForm] = 'onSubmitFilter';
			this.undelegateEvents();
			this.delegateEvents(this.events);

			// Events Listener
			// this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.render );
			this.listenTo( this.collection, 'request', this.requestServer );
			this.listenTo( this.collection, 'sync', this.responseServer );

			this.render();
            this.fillFields();
		},

		/*
		* Render View Element
		*/
		render: function () {

			return this;
		},

        fillFields: function () {
            _.each(this.parameters.dataFilter, function (value, name) {
                this.$formFilter.find('[name="'+ name +'"]').val(value);
            }.bind(this));
        },

		/**
		* request server
		*/
		requestServer: function (target, xhr, opts) {

			if(this.oldXhr) this.oldXhr.abort();
			delete this.oldXhr;

			this.oldXhr = xhr;
		},

		// response server
		responseServer: function (target, resp, opts) {

			this.$(this.parameters.nameForm).find(':submit').removeClass('disabled');
		},

		/**
		* on submit form
		*/
		onSubmitFilter: function (e) {
			e.preventDefault();

			var $formFilter = $(e.target);

			this.filter( $formFilter );
		},

		/**
		* change options on selects
		*/
		onChoice: function (e) {

		   var $formFilter = $(e.currentTarget).closest('form');

		   this.filter( $formFilter );
		},

		/**
		* change checked option filters
		*/
		onChecked: function (e) {

			var $formFilter = $(e.currentTarget).closest('form'),
				$check = $(e.target),
				replaces = {};

			replaces[ $check.attr('name') ] = $check.prop('checked');

			this.filter( $formFilter, replaces);
		},

		/**
		* with each key up filter
		*/
		onSearchName: function (e) {

			var $formFilter = $(e.currentTarget).closest('form');

			this.searchTimeout( $formFilter );
		},

		/**
		* clean data filters
		*/
		onCleanFilters: function (e){
			e.preventDefault();
			var $formFilter = $(e.currentTarget).closest('form');

			// reset fields
			this.resetFields($formFilter);

			this.filter( $formFilter, 'reset' );
		},

		/**
		* filter form data
		* @param Object|jQuery $formFilter
		*/
		filter: function ($formFilter, replaces) {

			replaces || (replaces = {});

			var _this = this,
				data = window.Misc.formToJson( $formFilter );

			// replace data attributes
			if( _.isObject(replaces) ) {
				_.each(replaces, function (value, key) {
					if( value == false ) data[ key ] = '';
				});
			}else if( replaces.toLowerCase() == 'reset' ) {
				this.parameters.dataFilter = {};
			}

			// extend dataFilter
			_.extend(this.parameters.dataFilter, data);

			// delete form token
			if( ({}).hasOwnProperty.call(this.parameters.dataFilter, '_token') ) {
				delete this.parameters.dataFilter['_token'];
			}

			// detele empty params
			_.each(_this.parameters.dataFilter, function (value, key) {

				if( value == '' || value === null || value === undefined ) {
					delete _this.parameters.dataFilter[key];
				}
			});

			$formFilter.find(':submit').addClass('disabled');

			if( typeof this.parameters.callBackFilter == 'function' ) {
				this.parameters.callBackFilter.call(null, this.parameters.dataFilter );

			}else {
				if( Backbone.PageableCollection !== undefined && this.collection instanceof Backbone.PageableCollection ) {
					this.collection.getFirstPage( {reset:true, data:this.parameters.dataFilter} );
					return;
				}

				this.collection.fetch(this.parameters.dataFilter, {reset:true, wait:true});
			}
		},

		/**
		* searching in a time established
		* @param $formFilter Element
		* @param replace Object
		*/
		searchTimeout: function ($formFilter, replaces) {

			window.clearTimeout( this.searching );
			delete this.searching;

			this.searching = window.setTimeout(function () {

	   			this.filter( $formFilter, replaces);

			}.bind(this), 500);
		},

		/**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
			var $resetedInputs = $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio, .select-dropdown').val('');

			// reset selects
			parentForm[0].reset();
			$(parentForm).find('select').trigger('change.select2')
										.prop('selectedIndex', 0);
		}
	});

})(jQuery, this, this.document);

/**
* Class FormSampleWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormSampleWindow = Backbone.View.extend({
        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy'
		},
        parameters: {
            data: {},
            title: '',
            edit: false,
            template: '',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters );
            }

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();

            this.$el.find('.modal-title').html(this.parameters.title);
            this.$el.find('.content-modal').html(this.parameters.template( attributes ));
            this.$el.modal("show").removeAttr('tabindex');

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function'){
                window.initComponent.autosizeTrigger();
            }
        },

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            window.Misc.setSpinner( this.$el );

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );

            _.extend(data, this.parameters);

            this.model.save(data, {wait: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                            listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );
                        }else{
                            window.Misc.showAlertBox( confCrop );
                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class FormVersionsWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormWindow = Backbone.View.extend({
        el: '#modal-form',
        template: _.template( ($('#form-modal-group-tpl').html() || '') ),
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy'
		},
        parameters: {
            data: {},
            title: '',
            template: '',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters );
            }

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {
            this.$el.find('.modal-title').html(this.parameters.title);
            this.$el.find('.content-modal').html(this.template(this.model.toJSON()));
            this.$el.modal("show").removeAttr('tabindex');

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "nombre_grupo_pregunta_encuesta",
                minHeight: 50,
                value: this.model.get('nombre_grupo_pregunta_encuesta'),
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('title-question-group'));

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "desc_grupo_pregunta_encuesta",
                value: this.model.get('desc_grupo_pregunta_encuesta'),
                column: "col-md-12",
                previewHide: true,
                requiredField: true
            }, null), document.getElementById('description-question-group'));

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof(window.initComponent.autosizeTrigger) == 'function'){
                window.initComponent.autosizeTrigger();
            }
        },

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            window.Misc.setSpinner( this.$el );

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );

            _.extend(data, this.parameters.data);

            if(this.model.id){
                this.model.save(data, {wait: true,
                    success: function (model, resp) {
                        // complete proccess
                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if( _.isObject( resp.errors ) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                 listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop =  $.extend({}, _this.configAlert, config);

                        //complete proccess
                        if( resp.success !== undefined ){
                            if( resp.success ){
                                window.Misc.showAlertBox( confCrop );
                            }else{
                                window.Misc.showAlertBox( confCrop );
                            }
                        }
                    }
                });
            }else{
                this.collection.create(data, {wait: true, reset: true,
                    success: function (model, resp) {
                        // complete proccess
                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                        : resp.errors;

                        if( _.isObject( resp.errors ) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop =  $.extend({}, _this.configAlert, config);

                        //complete proccess
                        if( resp.success !== undefined ){
                            if( resp.success ){
                                window.Misc.showAlertBox( confCrop );
                            }else{
                                window.Misc.showAlertBox( confCrop );
                            }
                        }
                    }
                });
            }
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class GlobalView  of Backbone
* @author KOI || @dropecamargo
* @link http://koi-ti.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.GlobalView = Backbone.View.extend({

      	el: 'body',
		events: {
            'click #menu_toggle': 'clickSidebar'
		},

        /**
        * Constructor Method
        */
		initialize: function() {
			// Initialize
		},

		clickSidebar: function(e) {
			e.preventDefault();

			var expiration = new Date();
			expiration.setFullYear(expiration.getFullYear() + 1);

			// Create or update the cookie:
			document.cookie = "menu_toggle=" + (this.$el.hasClass('nav-md') ? 'nav-md' : 'nav-sm') + "; path=/; expires=" + expiration.toUTCString();
		}
    });


})(jQuery, this, this.document);

/**
* Class LoginView extends of Backbone View
* @author TuProyecto || Desarrollador : @dropecamargo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.LoginView = Backbone.View.extend({

        el: '.login_wrapper',
        events:{

        },

        /**
        * Constructor Method
        */
        initialize : function() {
            // Google recaptcha
            if( this.$('.widget-login-recaptcha').length ) 
            {
                var widgetGRecaptcha = this.$('.widget-login-recaptcha')[0];
                setTimeout(function() {
                    grecaptcha.render(widgetGRecaptcha, {
                        'sitekey' : $(widgetGRecaptcha).data('key-recaptcha'),
                        'size': 'invisible',
                        'callback' : this.onLogin
                    })
                }.bind(this), 100)
            }
        },

        /*
        * Render View Element
        */
        render: function() {
            //
        },

        /*  
        * Event onLogin
        */
        onLogin: function(token) { 
            // Google recaptcha
            this.$('#form-login-account').submit();
        }
    });


})(jQuery, this, this.document);

/**
* Class Paginator extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.Paginator = Backbone.View.extend({

        tagName: 'ul' ,
        className: 'pagination',
        template: _.template( ($('#pagination-tpl').html() || '') ),
        maxLen: 8,
        events: {
            'click .arrow.start-page a': 'onStartPage',
            'click .arrow.end-page a': 'onEndPage',
            'click .arrow.prev-page a': 'onPrevPage',
            'click .arrow.next-page a': 'onNextPage',
            'click li:not(.arrow) a': 'onGetPage'
        },
        parameters: {
            nameForm: '',
            data: {}
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'onReasignLen');

            // extend view parameters
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            if( ! this.collection instanceof Backbone.PageableCollection )
                return;

            //Init Attributes
            this.$formFilter = this.parameters['nameForm'];

            // Events Listener
            this.listenTo( this.collection, 'reset', this.render );
            this.listenTo( this.collection, 'pageable:state:change', this.updatedState );

            // handler with resize window event
            this.onReasignLen();
            $(window).off('resize load', this.onReasignLen);
            $(window).on('resize load', this.onReasignLen);
        },

        /*
        * Render View Element
        */
        render: function () {
            var items = this.buildItems();
            var attributes = { items: items };
            this.$el.html( this.template(attributes) );

            this.$el.find('li.arrow').removeClass('unavailable')
                                     .addClass('waves-effect')
                                     .find('a').removeClass('disabled');

            if( this.collection.state.totalPages != this.collection.state.currentPage ){
                this.$el.find('li.current.active').addClass('unavailable disabled')
                                                        .removeClass('waves-effect')
                                                    .find('a').addClass('disabled').attr('readonly', true);
            }

            if( this.collection.state.firstPage == this.collection.state.currentPage ){
                this.$el.find('li.arrow.prev-page, li.arrow.start-page').addClass('unavailable disabled')
                                                        .removeClass('waves-effect')
                                                    .find('a').addClass('disabled');
            }

            if( this.collection.state.lastPage == this.collection.state.currentPage ){
                this.$el.find('li.arrow.next-page, li.arrow.end-page').addClass('unavailable disabled')
                                                        .removeClass('waves-effect')
                                                   .find('a').addClass('disabled');
            }

            return this;
        },

        /**
        * to calculate split on pagination
        */
        calSplit: function (start) {

            var splitAt = [],
                len = this.collection.state.totalPages,
                maxLen1_2 = Math.floor(this.maxLen/2),
                startPag = 0;
                maxLen1_2End = len - maxLen1_2;

            splitAt[0] = maxLen1_2;
            startPag = this.collection.state.currentPage - maxLen1_2 > 0 ? this.collection.state.currentPage - maxLen1_2 : 0;

            if( this.collection.state.currentPage >= maxLen1_2 ){
                splitAt[0] = this.collection.state.currentPage + 1;
            }
            splitAt[1] = maxLen1_2End;

            return {
                'startPag': startPag,
                'splitAt': splitAt
            };
        },

        /**
        * build pagination items object
        */
        buildItems: function () {
            var items = new Array(),
                startPag = 0,
                splitAt = [0,0],
                flagHellip = true;

            confPagination = this.calSplit();
            startPag = confPagination.startPag;
            splitAt = confPagination.splitAt;

            for (var i=startPag, len=this.collection.state.totalPages; i < len; i++) {

                if( i > splitAt[0] && i <= splitAt[1] ){

                    if( flagHellip ){
                        items.push({
                            indx: '',
                            title: '...',
                            classes: 'unavailable'
                        });
                        flagHellip = false;
                    }
                    continue;
                }

                items.push({
                    indx: i,
                    title: i+1,
                    classes: this.collection.state.currentPage == i ? 'current active' : ''
                });
            }

            return items;
        },

        /**
        * re asign length for mobile resolution
        */
        onReasignLen: function (e) {

            // if browser window is least 1024px
            if( $(window).width() <= 480 ) {
                this.maxLen = 4;
            }else if( $(window).width() <= 640 ) {
                this.maxLen = 6;
            } else {
                this.maxLen = 8;
            }

            // reload pagination
            this.render();
        },

        /**
        * event to fetch start page
        */
        onStartPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if( this.dataFilter !== undefined ) {
                this.parameters.dataFilter = this.dataFilter;
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            this.collection.getFirstPage({reset:true, data: this.parameters.dataFilter});
        },

        /**
        * event to fetch end page
        */
        onEndPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if( this.dataFilter !== undefined ) {
                this.parameters.dataFilter = this.dataFilter;
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            this.collection.getLastPage({reset:true, data: this.parameters.dataFilter});
        },

        /**
        * event to fetch the previous page
        */
        onPrevPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                $link = $(e.currentTarget);

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if( Object.keys(this.dataFilter).length > 2 && this.dataFilter !== undefined ) {
                this.parameters.dataFilter = _.extend(this.dataFilter, this.parameters.data);
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            if(this.collection.state.currentPage > this.collection.state.firstPage){
                this.collection.getPreviousPage({reset:true, data: this.parameters.dataFilter});
                this.updatedState();
            }
        },

        /**
        * event to fetch the next page
        */
        onNextPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                $link = $(e.currentTarget);

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if( Object.keys(this.dataFilter).length > 2 && this.dataFilter !== undefined ) {
                this.parameters.dataFilter = _.extend(this.dataFilter, this.parameters.data);
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            if(this.collection.state.currentPage < this.collection.state.lastPage){
                this.collection.getNextPage({reset:true, data: this.parameters.dataFilter});
                this.updatedState();
            }
        },

        /**
        * event to fecth a page
        */
        onGetPage: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var indx = $(e.currentTarget).attr('href').replace(/^#/, '');

            this.dataFilter = window.Misc.formToJson( this.$formFilter );

            if( Object.keys(this.dataFilter).length > 2 && this.dataFilter !== undefined ) {
                this.parameters.dataFilter = _.extend(this.dataFilter, this.parameters.data);
            }else{
                this.parameters.dataFilter = this.parameters.data;
            }

            this.collection.getPage(parseInt(indx), {reset: true, data: this.parameters.dataFilter});
        },

        /**
        * State change event
        */
        updatedState: function (newStates) {
            var currentPage = this.collection.state.currentPage,
                firstPage = this.collection.state.firstPage;

            if ( Object.keys(this.parameters.data).length > 0 ) {
                app.AppRouter.navigate(
                    Backbone.history.fragment.split('?')[0] + '?' + $.param(_.extend(
                        this.parameters.data,
                        currentPage > firstPage ? {page: (firstPage && currentPage) || currentPage + 1} : delete this.parameters.data.page
                    )),
                    { trigger: false, replace: true }
                )
            }
        }
    });

})(jQuery, this, this.document);

/**
* Class ProgramPhasesWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramPhasesWindow = Backbone.View.extend({

        el: '#modal-form',
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
            'ifChanged #edicion_formulario_registro': 'onFormEdition'
		},
        parameters: {
            template: _.template( ($('#form-modal-tpl').html() || '') ),
            dataFilter: { },
            data: { },
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters );

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
        },

        /*
        * Render View Element
        */
        render: function() {

            var _this = this;

            var attributes = {};

            // extend attributes confirm window
            if( this.model instanceof Backbone.Model ) _.extend(attributes, this.model.toJSON());

            // Change modal text and content
            this.$el.find('.modal-title').html('Agregar fase');
            this.$el.find('.content-modal').html( this.parameters.template(attributes) );

            this.$el.modal("show").removeAttr('tabindex');
            this.ready();

            // render editor
            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.model,
                formCreate: this.$formModal,
                value: this.model.get('descripcion_fase'),
                nameField: "descripcion_fase",
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('description-fase-editor'));

            if( !_.isUndefined(this.model.id) ){
                this.$el.find('input[name=descripcion_fase]').val( this.model.get('descripcion_fase') );

                if(this.model.get('edicion_formulario_registro')){
                    this.optionFormEditionDate( this.model.get('fecha_edicion_formulario_registro') );
                }
            }

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof(window.initComponent.datepickerTrigger) == 'function'){
                window.initComponent.datepickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        /**
        * Display input date edition form create
        */
        onFormEdition: function (e) {

            if($(e.target).is(':checked')){
                this.optionFormEditionDate();
            }else{
                $('#form-edition-date').remove();
            }
        },

        /*
        * Display input date edition form edit
        */
        optionFormEditionDate: function (param) {
            var itemFormEditionDate = _.template( ($('#item-registry-form-edition-date-tpl').html() || '') );
            var wrapFormEditionDate = this.$el.find('#registry-form-edition-date');
            wrapFormEditionDate.html( itemFormEditionDate );
            this.ready();

            if(param){
                $('#form-edition-date').find('#fecha_edicion_formulario_registro').val(param);
            }
        },

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );
                data['codigo_convocatoria'] = this.model.get('codigo_convocatoria');
                _.extend(data, this.parameters.data);

            this.model.save(data, {wait: true, patch: true,
                success: function (model, resp) {
                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    _this.$el.modal().off();
                    _this.$el.modal('hide');

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  $.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );
                        }else{
                            window.Misc.showAlertBox( confCrop );

                        }
                    }
                }
            });
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class QuestionFormWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.QuestionFormWindow = Backbone.View.extend({
        el: '#modal-form',
        template: _.template( ($('#form-options-question-tpl').html() || '') ),
        templateField: _.template( ($('#type-question-field-tpl').html() || '') ),
        templateOptionsQuestion: _.template( ($('#type-options-question-tpl').html() || '') ),
        templateOptionsQuestionFather: _.template( ($('#options-question-father-tpl').html() || '') ),
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
            'click .q-elements-content': 'onRenderTypeQuestion',
            'click .add-option': 'onAddOption'
		},
        parameters: {
            data: {},
            template: '',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters );
            }

            //Instance new collection
            this.optionList = new app.OptionsQuestionList();

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.listenTo( this.optionList, "add", this.onOneOption );
            this.listenTo( this.optionList, "reset", this.onAllOptions );
            this.listenTo( this.optionList, 'request', this.loadSpinner );
			this.listenTo( this.optionList, 'sync', this.responseServer);
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();

            if(this.parameters.data['squestion']){
                attributes.pregunta_padre = this.parameters.data['squestion'];
            }

            attributes.questions = _.unique(this.parameters.data['questions'], 'codigo_pregunta_encuesta');

            // Change modal text and content
            this.$el.find('.modal-title').html('Agregar pregunta');
            this.$el.find('.content-modal').html( this.template(attributes) );

            this.$el.modal("show").removeAttr('tabindex');
            this.ready();

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "texto_pregunta_encuesta",
                value: this.model.get('texto_pregunta_encuesta'),
                minHeight: 50,
                column: "col-md-12 col-sm-12 col-xs-12",
                previewHide: true
            }, null), document.getElementById('name-question'));

            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "texto_opcional_pregunta",
                value: this.model.get('texto_opcional_pregunta'),
                minHeight: 50,
                column: "col-md-12 col-sm-12 col-xs-12",
                previewHide: true,
                requiredField: true
            }, null), document.getElementById('name-question-help'));

            if(this.parameters.data['squestion'] || this.model.get('pregunta_padre') ){
                this.$el.find('input[name=numero_pregunta_encuesta]').removeAttr('required');
            }

            if( !_.isUndefined(this.model.id) ){
                this.$el.find('input[name=texto_pregunta_encuesta]').val( this.model.get('texto_pregunta_encuesta') );
                this.$el.find('input[name=texto_opcional_pregunta]').val( this.model.get('texto_opcional_pregunta') );

                this.onTypeQuestion({tipo_pregunta_encuesta: this.model.get('tipo_pregunta_encuesta'), tipo_campo_pregunta: this.model.get('tipo_campo_pregunta'), longitud: this.model.get('longitud_pregunta_encuesta')});
            }

            if(this.$('#pregunta_padre').val()){
                var data = _.find(this.parameters.data['questions'], function(model){
                    return model.codigo_pregunta_encuesta == this.$('#pregunta_padre').val();
                });
console.log('data: ', data);
console.log('model: ', this.model);
                this.onOptionsQuestionFather(data);
            }

            this.renderElement();

            if(!_.isUndefined(this.parameters.data['opciones']) && this.parameters.data['opciones'].length){
                this.optionList.reset( this.parameters.data['opciones'] );
            }
            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof(window.initComponent.datepickerTrigger) == 'function'){
                window.initComponent.datepickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        // Render Element
        renderElement: function () {
            this.$wrapperOption = this.$('#field-option');
        },

        onOptionsQuestionFather: function (data) {
            var optionsQuestionFather = this.$('#options-question-father');

            optionsQuestionFather.html( this.templateOptionsQuestionFather( {data: data} ) );

            this.ready();
        },

        onRenderTypeQuestion: function (e) {
            var data = $(e.target).val() ? $(e.target).val().split("_") : '',
                dataNew = [];

            dataNew.tipo_pregunta_encuesta = data[0];
            dataNew.tipo_campo_pregunta = data[1];

            this.onTypeQuestion(dataNew);
        },

        onTypeQuestion: function (data) {
            var typeQuestion = this.$('.type-question-field');

            if(data.tipo_campo_pregunta){
                if( data.tipo_campo_pregunta == window._tp.typeQuestionField['singleText']){
                    typeQuestion.html( this.templateField( { id: data.tipo_campo_pregunta, longitud_pregunta_encuesta: data.longitud } ) )
                }

                if( data.tipo_campo_pregunta == window._tp.typeQuestionField['longText']){
                    typeQuestion.html( this.templateField( { id: data.tipo_campo_pregunta, longitud_pregunta_encuesta: data.longitud } ) )
                }

                if( data.tipo_campo_pregunta == window._tp.typeQuestionField['select'] ){
                    typeQuestion.html( this.templateOptionsQuestion( { id: data.tipo_campo_pregunta} ) )
                }
            }

            if(!data.tipo_campo_pregunta && data.tipo_pregunta_encuesta){
                if( data.tipo_pregunta_encuesta == window._tp.typeQuestionSurvey['single'] || data.tipo_pregunta_encuesta == window._tp.typeQuestionSurvey['multiple'] ){
                    typeQuestion.html( this.templateOptionsQuestion( { id: data.tipo_pregunta_encuesta} ) )
                }
            }

            if(typeQuestion.find('#tipo_pregunta_encuesta').length){
                $('#tipo_pregunta_encuesta').remove();
            }
        },

        // Travel data for create view of options
        onOneOption: function (option) {
            var view = new app.OptionsQuestionsListView({
                model: option
            });
            this.$wrapperOption.append( view.render().el );
        },

        // Add one to one options
        onAddOption: function () {
            var listOption = 0,
                data = window.Misc.formToJson(this.$formModal),
                last = _.last(this.optionList.pluck('codigo_opcion_encuesta'));
                _.extend(data, this.parameters.data);

            if(!_.isUndefined(last)){
                listOption = last;
            }

            data.codigo_opcion_encuesta = parseInt(listOption) + 1;
            if(!_.isEmpty(data.texto_opcion_encuesta) && !_.isEmpty(data.orden_opcion_encuesta)){
                if(this.model.id){
                    data.codigo_pregunta_encuesta = this.model.get('codigo_pregunta_encuesta');

                    // New model data
                    this.optionList.create(data, {wait:true, success: function(model, resp, opts){
                        var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                        (resp.message !== undefined ? resp.message : '')
                        : resp.errors;

                        if( _.isObject( resp.errors ) ) {
                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        };
                        _.extend( this.configAlert, config );

                        window.Misc.showAlertBox( this.configAlert );
                    }.bind(this)});
                }else {
                    this.renderElement();
                    this.optionList.add(data);
                }

                // Clear inputs
                this.resetFields( this.$formModal.find('[name="fields_option_question"]') );
            }else{
                var config = {
                    'text': 'Debe tener texto opción y un orden',
                    'type': 'alert'
                };
                _.extend( this.configAlert, config );

                window.Misc.showAlertBox( this.configAlert );
            }

        },

        onAllOptions: function () {
            this.$wrapperOption.html('');
            this.optionList.forEach( this.onOneOption, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.wrapperOption );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.wrapperOption,
                'direct': false
            });
        },

        /**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
            $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio').val('');

			this.ready();
		},

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );

            if(this.optionList.length){
                data.options = this.optionList.toJSON();
            }

            _.extend(data, _.omit(this.parameters.data, 'questions'));

            if(this.model.id){
                this.model.save(data, {wait: true, patch: true,
                    success: function (model, resp) {
                        // complete proccess
                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if( _.isObject( resp.errors ) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop =  _.extend({}, _this.configAlert, config);

                        //complete proccess
                        if( resp.success !== undefined ){
                            if( resp.success ){
                                _this.model.changed;
                                window.Misc.showAlertBox( confCrop );
                            }else{
                                window.Misc.showAlertBox( confCrop );

                            }
                        }
                    }
                });
            }else{
                this.collection.create(data, {wait: true,
                    success: function (model, resp) {
                        // complete proccess
                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if( _.isObject( resp.errors ) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop =  _.extend({}, _this.configAlert, config);

                        //complete proccess
                        if( resp.success !== undefined ){
                            if( resp.success ){
                                window.Misc.showAlertBox( confCrop );
                            }else{
                                window.Misc.showAlertBox( confCrop );

                            }
                        }
                    }
                });
            }
        },

        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);

/**
* Class ComponentSearchUserView  of Backbone
* @author TuProyecto || @dropecamargo
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ComponentSearchUserView = Backbone.View.extend({

      	el: 'body',
        template: _.template( ($('#form-users-modal-tpl').html() || '') ),
		events: {
            'click .btn-search-user': 'search',
            'click .btn-clear-user': 'clear',
            'click .tp_input-group-addon': 'onModalUserSearch',
            'click .a-search-tercero-component-table': 'setUser',
            'change input.correo_electronico_user': 'emailChanged',
		},

        /**
        * Constructor Method
        */
		initialize: function() {
			// Initialize
            this.$modalComponent = this.$('#modal-form-search');

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
		},

		onModalUserSearch: function(e) {
            e.preventDefault();
            var _this = this;

            // Render template
            this.$modalComponent.find('.modal-title').html( $(e.target).attr('data-title') );
            this.$modalComponent.find('.content-modal').html( this.template({ }) );

            // References
            this.$searchNombre      = this.$('#nombre_usuario_datatable');
            this.$searchNickname    = this.$('#nickname_usuario_datatable');
            this.$searchEmail       = this.$('#correo_electronico_datatable');
            this.$searchCity        = this.$('#codigo_ciudad_datatable');

            this.$userListSearchTable = this.$('#user-list-search-table');
			this.$inputContent = this.$("#"+$(e.currentTarget).attr("data-field"));
            this.$inputName = this.$("#"+this.$inputContent.attr("data-name"));
            this.role = this.$inputContent.attr("data-role");

            this.userListSearchTable = this.$userListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('usuario.search') ),
                    data: function( data ) {
                        data.nombre_usuario     = _this.$searchNombre.val();
                        data.nickname_usuario   = _this.$searchNickname.val();
                        data.correo_electronico = _this.$searchEmail.val();
                        data.nombre_ciudad      = _this.$searchCity.val();
                        data.role = _this.role;
                    }
                },
                columns: [
                    { data: 'nombre_usuario',       name: 'nombre_usuario'      },
                    { data: 'nickname_usuario',     name: 'nickname_usuario'    },
                    { data: 'correo_electronico',   name: 'correo_electronico'  },
                    { data: 'ciudad',               name: 'ciudad'              },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="" title="Ver usuario" style="color:#3FC1A5" class="a-search-tercero-component-table">'+full.nombre_usuario+'</a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });

            // Modal show
            this.ready();
			this.$modalComponent.modal('show');
		},

		setUser: function(e) {
			e.preventDefault();

	        var data = this.userListSearchTable.row( $(e.currentTarget).parents('tr') ).data();

			this.$inputContent.val( data.correo_electronico );
			this.$inputName.val( data.nombre_usuario );

			this.$modalComponent.modal('hide');
		},

		search: function(e) {
			e.preventDefault();

		    this.userListSearchTable.ajax.reload();
		},

		clear: function(e) {
			e.preventDefault();

            this.$searchNombre.val('');
            this.$searchEmail.val('');
            this.$searchNickname.val('');
            this.$searchCity.select2('val', '');

            this.userListSearchTable.ajax.reload();
		},

		emailChanged: function(e) {
			var _this = this;

			this.$inputContent = $(e.currentTarget);
			this.$inputName = this.$("#"+$(e.currentTarget).attr("data-name"));
			this.$wraperConten = this.$("#users-search-toggle");

			var userSearch = this.$inputContent.val();

            // Before eval clear data
            this.$inputName.val('');

			if(!_.isUndefined(userSearch) && !_.isNull(userSearch) && userSearch != '') {
				// Get user
	            $.ajax({
	                url: window.Misc.urlFull(Route.route('usuario.valid.email')),
	                type: 'GET',
	                data: { email: userSearch },
	                beforeSend: function() {
						_this.$inputName.val('');
	                    window.Misc.setSpinner( _this.$wraperConten );
	                }
	            })
	            .done(function(resp) {

	                window.Misc.removeSpinner({
                        'wrap': this.$wraperConten,
        				'direct': false
                    });

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                            listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    _.extend(_this.configAlert, config);

	                if(resp.success) {
	                    if(!_.isUndefined(resp.labelname+' '+resp.labellastname) && !_.isNull(resp.labelname+' '+resp.labellastname)){
							_this.$inputName.val(resp.labelname+' '+resp.labellastname);
	                    }
                    }else {
                        window.Misc.showAlertBox( _this.configAlert );
                    }
	            });
	     	}
		},

        /**
        * fires libraries js
        */
        ready: function () {
            // to fire plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();
        }
    });


})(jQuery, this, this.document);

/**
* Class WysiwygView extends of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.WysiwygView = Backbone.View.extend({
        template: _.template( ($('#bootstrap-wysiwyg-tpl').html() || '') ),
        events: {
            // 
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            if ( opts !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({},this.parameters, opts.parameters);
            };

            // Render
            this.render();
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {},
            _this = this;
            this.$el.html( this.template(attributes) );

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        }
    });    

})(jQuery, this, this.document);

/**
* Class ArticleCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleCreateEditView = Backbone.View.extend({
        el: '#articles-content',
        events: {
            'submit #form-article': 'addArticle'
        },
        parameters: {
            codigo_contenido: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            // Initialize attributes
            this.$wrapperImgToCrop = this.$('#wrap-article-uploader-tocrop');
            this.$formCreate = this.$('#form-article');

            if(this.model.id){
                this.referenceViews();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            if( this.$('#section-channel-content').length > 0 ){
                // Render multiselect channel content
                this.channelContentView = new app.ChannelContentView({
                    el: this.$('#section-channel-content'),
                    parameters:{
                        id_contenido: this.model.get('codigo_contenido'),
                        tipo_contenido: window._tp.getModule['blog']
                    }
                });
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('contenido.edit', {contenido: this.model.get('codigo_contenido')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                }
            }
        },

        /*
         * Add article
        */
        addArticle: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {patch: true, wait: true} );
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-article'),
				imgCrop: this.$('#img-article-tocrop'),
				previewImg: this.$('#article-preview-tocrop'),
				uploaderImg: this.$('#uploader-article-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
					maxWidthImg : 780 * 4,
					maxHeightImg : 520 * 4,
					minWidthImg : 780,
					minHeightImg : 520
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
                messages: window._tp.messages,
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-article')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {
							if( resp.success ){
								_this.model.set('imagen_contenido', resp.file_path);
                                _this.$('[name="imagen_contenido"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		}
   });

})(jQuery, this, this.document);

/**
* Class ArticleDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleDetailView = Backbone.View.extend({
        el: '#articles-content',
        events: {
            'submit #form-article': 'addArticle'
        },
        parameters: {
            codigo_contenido: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            // this.voucherList = new app.PurchasesList();

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            // Initialize attributes
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            //
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        addArticle: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            data.codigo_contenido = this.model.get('codigo_contenido');
            this.model.save( data, {patch: true, wait: true} );
        }
   });

})(jQuery, this, this.document);

/**
* Class ArticleItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleItemView = Backbone.View.extend({
        tagName: 'li',
        className: 'article-list',
        template: _.template( ($('#content-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-content-confirm-tpl').html() || '') ),
        events: {
            'click .btn-back': 'onModalConfirm',
            'click .btn-active': 'onModalConfirm',
            'click .btn-approve': 'onModalConfirm',
            'click .btn-inactive': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            return this;
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            var _this = this,
                action = $(e.target).attr('data-value'),
                article_name = $(e.target).attr('data-name'),
                data = {
                    'change_state': true,
                    'action': action
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        article_name: article_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );

                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ArticleListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleListView = Backbone.View.extend({
        el: '#articles-content',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // initialize reference to elements
            this.$formFilter = this.$('#form-article-filter');
            this.$postsWrap = this.$('#tp_list-content-article');
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$blockFiltersMenu = this.$('#content-form-article-filter');
            this.$noResults = this.$('#article-list > .no-results-filter');

			// set paginations
			this.$wrapPagination.each(function(index, el) {
				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': _this.$formFilter,
						'data': _this.parameters.dataFilter
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // Events Listeners
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.on('getdata', this.getData);
        },

        render: function () {
            var _this = this;
            // set block filter
            this.$blockFiltersMenu.each(function(index, el) {
                var blockFilterMenu = new app.FilterData({
                    el: el,
                    collection: _this.collection,
                    parameters: {
                        'nameForm': _this.$formFilter,
                        'callBackFilter': function (newDataFilter) {

                            // navigate to route
                            // app.AppRouter.navigate(
                            //     Route.route('contenido.index', _.omit(newDataFilter, function (value, key) {
                            //         return key === 'codigo_estado' && value == window._tp.getState['active'];
                            //     })),
                            //     {trigger: false, replace: true}
                            // );
                            _this.getData(newDataFilter, true);
                        },
                        'dataFilter': _.extend({}, _this.parameters.dataFilter)
                    }
                });
            });
        },

        /**
        * get reset data
        * @param dataFilter Object
        * @param replace Boolean
        */
        getData: function  (dataFilter, replace) {
            dataFilter || (dataFilter = {});
            replace || (replace = false);

            // if data replaced to override dataFilter
            if(replace) {
                _.extend(this.parameters.dataFilter, _.omit(this.parameters.dataFilter, function (value, key, object) {
                    if( !_.findKey(dataFilter, key) ) {
                        delete object[key];
                    }
                    return !_.findKey(dataFilter, key);
                }), dataFilter);
            }else{
                _.extend(this.parameters.dataFilter, dataFilter);
            }

            var passedPage = parseInt(this.parameters.dataFilter.page),
                firstPage = this.collection.state.firstPage,
                pageSize = this.collection.state.pageSize;

            // Calculate passed page from query params
            passedPage = !_.isNaN(passedPage) ? (firstPage && passedPage) || passedPage - 1 : firstPage;

            this.collection.getPage(passedPage, {
                reset: true,
                data: _.clone(this.parameters.dataFilter)
            });
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object marketPlaceModel Model instance
		*/
		addOne: function (articleModel) {

		   var view = new app.ArticleItemView({
				model: articleModel,
				parameters: {
					dataFilter: this.parameters.dataFilter
				}
			});

			this.$postsWrap.append( view.render().el );

            if( (this.collection.indexOf(articleModel) + 1) >= this.collection.length ) {
                this.ready();
            }
		},

		/**
		* Render all view Marketplace of the collection
		*/
		addAll: function () {
            if(!this.collection.length) {
                this.$noResults.show();
                window.Misc.removeSpinner({'wrap': this.$postsWrap});
            }else {
                this.$noResults.hide();
            }

			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {
			window.Misc.setSpinner( this.$postsWrap );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {
			window.Misc.removeSpinner({
                'wrap': this.$postsWrap
            });

			// set result count
			this.resultCount(this.collection.state);
		},

		/**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {
            var fromResult = 0,
                toResult = 0;

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

            if(this.collection.state.totalPages){
                fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1;
            }

			toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class CategoryCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CategoryCreateEditView = Backbone.View.extend({
        el: '#category-content',
        events: {
            'submit #form-category': 'addCategory'
        },
        parameters: {

        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.channelCategoryModel = new app.ChannelCategoryModel();

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            //
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){

                    window.Misc.showAlertBox(this.configAlert);
                    app.AppRouter.navigate( Route.route('comunidad.categoria.edit',{categoria: this.model.get('codigo_categoria_canal')}) );

                }else {
                    window.Misc.showAlertBox(this.configAlert);
                }
            }
        },

        /*
         * Add category
        */
        addCategory: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true} );
        }
   });

})(jQuery, this, this.document);

/**
* Class CategoyListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CategoyListView = Backbone.View.extend({

        el: '#category-content',
        templateConfirm: _.template( ($('#confirm-category-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            this.channelCategoryModel = new app.ChannelCategoryModel();
        },

        /*
         * Render View Element
         */
        render: function() {

            // Initialize attributes
            this.$searchState       = this.$('#codigo_estado');
            this.$searchNombre      = this.$('#nombre_categoria_canal');
            this.$categoryListSearchTable    = this.$('#category-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.categoryListSearchTable = this.$categoryListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('comunidad.categoria.index') ),
                    data: function( data ) {
                        data.nombre_categoria_canal   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_categoria_canal', name: 'nombre_categoria_canal'       },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            var ucFirst = full.nombre_categoria_canal.charAt(0).toUpperCase() + full.nombre_categoria_canal.slice(1)

                            return '<a href="' + window.Misc.urlFull(Route.route('comunidad.categoria.edit', {categorium: full.codigo_categoria_canal}) ) + '" title="Ver categoría" style="color:#3FC1A5">'+ucFirst+'</a>';
                        }
                    },
                    {
                        targets: 1,
                        width: '10%',
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="'+ window.Misc.urlFull(Route.route('comunidad.categoria.edit', {categorium: full.codigo_categoria_canal}) ) +'" title="Editar categoría" class="btn btn-default btn-xs primary"><i class="glyphicon glyphicon-pencil blue"></i></a>'+
                                '<a title="Inactivar categoría" data-id="'+ full.codigo_categoria_canal +'" class="btn btn-default btn-xs success"><i class="glyphicon glyphicon-ok green"></i></a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.codigo_estado == window._tp.getState['inactive'] ) {
                        $(row).find('.green').attr( "class", "glyphicon glyphicon-remove red" );
                        $(row).find('.success').attr( "title", "Activar categoría" );
                    }if(data.codigo_estado == window._tp.getState['active']){
                        $(row).find('.red').attr( "class", "glyphicon glyphicon-ok green" );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.categoryListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchState.val('');
            this.$searchNombre.val('');

            this.categoryListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            this.listenToOnce( this.channelCategoryModel, 'request', this.loadSpinner );

            var _this = this,
                data = {
                    'codigo_categoria_canal': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.channelCategoryModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.categoryListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ChannelCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelCreateEditView = Backbone.View.extend({
        el: '#channel-content',
        templateProfessionSearch: _.template( ($('#search-professions-toggle-tpl').html() || '') ),
        events: {
            'click .round-button': 'onModal',
            'submit #form-channel': 'addChannel',
            'click .btn-add-profession': 'onProfessionSearchToggle',
            'submit #form-profession-channel': 'onAddProfession',
            'click #profession-tab': 'onGetProfessions'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.$professionsSearch = this.$('#search-professions-toggle');

            this.channelCategoryModel = new app.ChannelCategoryModel();
            this.channelProfessionList = new app.ChannelProfessionsList();

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            this.$searchName = this.$('#nombnre_profesion_persona');
            this.referenceViews();
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }
        },

        // Reference to view
        referenceViews: function () {
            var _this = this;

            // View list users channel
            this.userChannelModel = new app.UserChannelModel();

            var channelUserListView = new app.ChannelUserListView({
                el: this.$('.tp_x_content'),
				model: this.userChannelModel,
                collection: this.collection,
				parameters: {
                    data: _this.parameters.dataFilter,
                    channel: _this.model.get('codigo_canal')
				}
			});

            channelUserListView.trigger('getdata', {channel: this.model.get('codigo_canal')});
        },

        onGetProfessions: function () {

            // View list professions channel
            channelProfessionsListView = new app.ChannelProfessionsListView({
                el: this.$('.tp_x_content'),
                collection: this.channelProfessionList,
				parameters: {
                    channel: this.model.get('codigo_canal'),
                    data: { resource: window._tp.getResource['professions'] }
				}
            });

            channelProfessionsListView.trigger('getdata', {
                channel: this.model.get('codigo_canal'),
                resource: window._tp.getResource['professions']
            });
        },

        // Slide compenent search profession
        onProfessionSearchToggle: function (e) {
            e.preventDefault();

            // Render template in mode hide
            this.$professionsSearch.html( this.templateProfessionSearch() ).hide();
            this.$professionsSearch.slideToggle('slow');
            this.ready();
        },

        // Add user collection
        onAddProfession: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( e.target );

            data.channel = this.model.get('codigo_canal');
            data.codigo_tabla_vinculo_canal = window._tp.getResource['professions'];

            // Init spinner
            window.Misc.setSpinner( this.$el );

            this.channelProfessionList.trigger('store', data);

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var _this = this,
                type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        setTimeout(function(){
                            window.Misc.redirect( app.AppRouter.navigate( Route.route('comunidad.canal.edit',{canal: _this.model.get('codigo_canal') }) ) );
                        }, 3000);
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                }
            }
        },

        /*
         * Add channel
        */
        addChannel: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true} );
        },

        // Open modal view
        onModal: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalChannelCategory = new app.FormSampleWindow({
                model: this.channelCategoryModel,
                parameters: {
                    template: _.template( ($('#form-modal-tpl').html() || '') ),
                    title: 'Agregar categoría'
                }
            });

            this.modalChannelCategory.render();
        }
   });

})(jQuery, this, this.document);

/**
* Class ChannelListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelListView = Backbone.View.extend({

        el: '#channel-content',
        templateConfirm: _.template( ($('#confirm-channel-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            this.channelModel = new app.ChannelModel();
        },

        /*
         * Render View Element
         */
        render: function() {

            // Initialize attributes
            this.$channelListSearchTable    = this.$('#channel-list-search-table');
            this.$searchNombre              = this.$('#nombre_canal');
            this.$searchState               = this.$('#codigo_estado');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.channelListSearchTable = this.$channelListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('comunidad.canal.index') ),
                    data: function( data ) {
                        data.nombre_canal   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_canal', name: 'nombre_canal'       },
                    { data: 'descripcion_canal',  name: 'descripcion_canal' },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            var ucFirst = full.nombre_canal.charAt(0).toUpperCase() + full.nombre_canal.slice(1);
                            return '<a href="' + window.Misc.urlFull(Route.route('comunidad.canal.edit', {canal: full.codigo_canal}) ) + '" title="Ver canal" style="color:#3FC1A5">'+ucFirst+'</a>';
                        }
                    },
                    {
                        targets: 2,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.channelListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchState.val('');
            this.$searchNombre.val('');

            this.channelListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            this.listenToOnce( this.channelModel, 'request', this.loadSpinner );

            var _this = this,
                template,
                target = $(e.currentTarget);
                data = {
                    'codigo_canal': target.data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm( {
                        channel: target.data('name'),
                        action: target.data('action'),
                        count: target.data('inscribed'),
                        codigo_estado: target.data('state')
                    } ),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.channelModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.channelListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ChannelProfessionItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelProfessionItemView = Backbone.View.extend({
        tagName: 'tr',
        template: _.template( ($('#list-assignment-profession-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-channel-profession-tpl').html() || '') ),
        events: {
            'click .danger': 'onRemove'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters);

            // initialize attributes

            // Events listeners
            this.listenTo(this.model, 'destroy', this.remove);
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo(this.model, 'sync', this.responseServer);
        },

        /**
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            // references to elements

            return this;
        },

        /**
        * remove DOM element
        */
        remove: function () {

            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( target instanceof Backbone.Model )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /**
        * remove item and send a request to the server
        */
        onRemove: function (e) {
            e.preventDefault();

            var action = $(e.currentTarget).attr('data-action'),
                profession_name = $(e.currentTarget).attr('data-name');

            var deleteConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template:this.templateConfirm( {
                        action : action,
                        profession_name: profession_name
                    } ),
                    titleConfirm: 'Eliminar profesión',
                    callBack: function (respState, resp, dataFilter) {

                        if( respState ) {
                            window.Misc.showAlertBox({
                                text: resp.message !== undefined ? resp.message : '...',
                                type: 'success'
                            });
                        }
                    }
                }
            });
            deleteConfirm.render();
        }
    });

})(jQuery, this, this.document)

/**
* Class ChannelProfessionsListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelProfessionsListView = Backbone.View.extend({
        tagName: 'table',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Initialize attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;

            // initialize reference to elements
            this.$formFilter    = this.$('#channel-profession-filter');
            this.$noResults     = this.$('#article-list > .no-results-filter');
            this.$wrapPagination    = this.$('.wrap-pagination-professions');
            this.$blockFiltersMenu  = this.$('#channel-profession-filter-content');

			// set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': this.$formFilter,
						'data': _.extend(_this.parameters.dataFilter, _this.parameters.data)
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // set block filter
            this.$blockFiltersMenu.each(function(index, el) {
                var blockFilterMenu = new app.FilterData({
                    el: el,
                    collection: _this.collection,
                    parameters: {
                        'nameForm': _this.$formFilter,
                        'callBackFilter': function (newDataFilter) {
                            _this.getData(_.extend(newDataFilter, _this.parameters.data ? { channel: _this.parameters.channel, resource: window._tp.getResource['professions'] } : _this.parameters.data ), true);
                        },
                        'dataFilter': _.extend({
                            channel: _this.parameters.channel
                        }, _this.parameters.dataFilter)
                    }
                });
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

            // custom events listener
            this.listenTo( this.collection, 'store', this.storeOne );

             // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

            this.on('getdata', this.getData);
        },

        /**
        * get reset data
        *
        */
        getData: function  (dataFilter, replace) {
            dataFilter || (dataFilter = {});
            replace || (replace = false);

            // if data replaced to override dataFilter
            if(replace) {
                _.extend(this.parameters.dataFilter, _.omit(this.parameters.dataFilter, function (value, key, object) {
                    if( !_.findKey(dataFilter, key) ) {
                        delete object[key];
                    }
                    return !_.findKey(dataFilter, key);
                }), dataFilter);
            }else{
                _.extend(this.parameters.dataFilter, dataFilter);
            }

            var passedPage = parseInt(this.parameters.dataFilter.page),
                firstPage = this.collection.state.firstPage,
                pageSize = this.collection.state.pageSize;

            // Calculate passed page from query params
            passedPage = !_.isNaN(passedPage) ? (firstPage && passedPage) || passedPage - 1 : firstPage;

            this.collection.getPage(passedPage, {
                reset: true,
                data: _.clone(this.parameters.dataFilter)
            });
        },

        /**
        * fires libraries js
        */
        ready: function () {

            // reload plugins
        },

        /**
        * Render view comment by model
        * @param Object linkChannelModel Model instance
        */
        addOne: function (linkChannelModel, collection, opts) {
            if( _.isUndefined(linkChannelModel.id) ){
                return;
            }

            var view = new app.ChannelProfessionItemView({
                model: linkChannelModel
            });

            this.$el.find('tbody').append( view.render().el );
            this.ready();
        },

        /**
        * Render all view jury of the collection
        */
        addAll: function () {
            if(!this.collection.length) {
                this.$noResults.show();
            }else {
                this.$noResults.hide();
            }

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a assignment jury
        * @param form element
        */
        storeOne: function ( data ) {

            data || (data = {});
            this.collection.create(data, {patch:true, wait:true});
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            if( target instanceof Backbone.Collection )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            // remove spinner
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){

                    window.Misc.showAlertBox(this.configAlert);

                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }

            // set result count
			this.resultCount(this.collection.state);
        },

        /**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {
            var fromResult = 0,
                toResult = 0;

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

            if(this.collection.state.totalPages){
                fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1;
            }

			toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count-professions').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		}
   });

})(jQuery, this, this.document);

/**
* Class ChannelUserItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelUserItemView = Backbone.View.extend({
        tagName: 'li',
        template: _.template( ($('#user-role-list-tpl').html() || '') ),
        events: {
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, 'destroy', this.remove );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );
            return this;
        },

        /**
        * remove DOM element
        */
        remove: function () {
            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                collection = this.model.collection;

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: _.template($("#confirm-user-tpl").html() || ""),
                    titleConfirm: "Eliminar usuario",
                    callBack: function (respState, resp, dataFilter) {

                        if( respState ) {
                            window.Misc.showAlertBox({
                                text: resp.message !== undefined ? resp.message : '...',
                                type: 'success'
                            });

                            window.Misc.removeSpinner({
                                'wrap': _this.$el.parents(),
                                'direct': false
                            });
                            collection.remove(_this.model);
                        }
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ChannelUserListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ChannelUserListView = Backbone.View.extend({
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        templateUsersSearch: _.template( ($('#search-users-toggle-tpl').html() || '') ),
        events: {
            'click .btn-add': 'onUserSearchToggle',
            'submit #form-user-channel': 'onAddUser'
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // initialize reference to elements
            this.$formFilter    = this.$('#channel-user-filter');
            this.$postsWrap     = this.$('#list-content-article');
            this.$usersSearch   = this.$('#search-users-toggle');
            this.$noResults     = this.$('#article-list > .no-results-filter');
            this.$wrapPagination    = this.$('.wrap-pagination');
            this.$blockFiltersMenu  = this.$('#channel-user-filter-content');

			// set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': this.$formFilter,
						'data': _.extend(_this.parameters.dataFilter, _this.parameters.data)
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // set block filter
            this.$blockFiltersMenu.each(function(index, el) {
                var blockFilterMenu = new app.FilterData({
                    el: el,
                    collection: _this.collection,
                    parameters: {
                        'nameForm': _this.$formFilter,
                        'callBackFilter': function (newDataFilter) {
                            _this.getData(_.extend(newDataFilter, _this.parameters.data ? { channel: _this.parameters.channel } : _this.parameters.data ), true);
                        },
                        'dataFilter': _.extend({
                            channel: _this.parameters.channel
                        }, _this.parameters.dataFilter)
                    }
                });
            });

            // Events Listeners
			this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
            if(!_.isUndefined(this.parameters.channel)){
                this.on('getdata', this.getData);
            }
        },

        render: function () {
            //
        },

        /**
        * get reset data
        *
        */
        getData: function  (dataFilter, replace) {
            dataFilter || (dataFilter = {});
            replace || (replace = false);

            // if data replaced to override dataFilter
            if(replace) {
                _.extend(this.parameters.dataFilter, _.omit(this.parameters.dataFilter, function (value, key, object) {
                    if( !_.findKey(dataFilter, key) ) {
                        delete object[key];
                    }
                    return !_.findKey(dataFilter, key);
                }), dataFilter);
            }else{
                _.extend(this.parameters.dataFilter, dataFilter);
            }

            var passedPage = parseInt(this.parameters.dataFilter.page),
                firstPage = this.collection.state.firstPage,
                pageSize = this.collection.state.pageSize;

            // Calculate passed page from query params
            passedPage = !_.isNaN(passedPage) ? (firstPage && passedPage) || passedPage - 1 : firstPage;

            this.collection.getPage(passedPage, {
                reset: true,
                data: _.clone(this.parameters.dataFilter)
            });
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object UserChannelModel Model instance
		*/
		addOne: function (UserChannelModel) {
            if (UserChannelModel.changed && UserChannelModel.changed.success != false) {
                var view = new app.ChannelUserItemView({
                    model: UserChannelModel,
                    parameters: {
                        dataFilter: this.parameters.dataFilter
                    }
                });

                this.$postsWrap.append( view.render().el );

                if( (this.collection.indexOf(UserChannelModel) + 1) >= this.collection.length ) {
                    this.ready();
                }
            }
		},

		/**
		* Render all view Course of the collection
		*/
		addAll: function () {

            if(!this.collection.length) {
                this.$noResults.show();
            }else {
                this.$noResults.hide();
            }

			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {
			window.Misc.setSpinner( this.$el );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {
			window.Misc.removeSpinner({
                'wrap': this.$el,
				'direct': false
            });

			// set result count
			this.resultCount(this.collection.state);
		},

        // Slide compenent search user
        onUserSearchToggle: function (e) {
            e.preventDefault();

            // Render template in mode hide
            this.$usersSearch.html( this.templateUsersSearch() ).hide();
            this.$usersSearch.slideToggle('slow');
        },

        // Add user collection
        onAddUser: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = window.Misc.formToJson( e.target );

            data.channel = this.parameters.channel;

            window.Misc.setSpinner( this.$el );

            this.collection.create(data, {wait: true, reset: true,
                success: function(model, resp, opts){

                window.Misc.removeSpinner({
                    'wrap': this.$el,
                    'direct': false
                });

                // response success or error
                var type = resp.success ? 'success' : 'alert',
                    text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                        : resp.errors;

                if( _.isObject( resp.errors ) ){

                    var listError = '<ul>';

                    $.each(resp.errors, function(field, item) {
                        listError += '<li>'+ item[0] +'</li>';
                    });
                    listError += '</ul>';

                    text = listError;
                }

                var config = {
                    'text': text,
                    'type': type
                }
                _.extend(_this.configAlert, config);

                //complete proccess
                if( resp.success !== undefined ){
                    if( resp.success ){
                        window.Misc.showAlertBox( _this.configAlert );
                        this.$('#correo_electronico_filter_data').val('');
                        this.$('#nombre_usuario_filter_data').val('');
                    }else{
                        window.Misc.showAlertBox( _this.configAlert );
                    }
                }
            }.bind(this)});
        },

		/**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {
            var fromResult = 0,
                toResult = 0;

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

            if(this.collection.state.totalPages){
                fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1;
            }

			toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class CourseContentItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseContentItemView = Backbone.View.extend({
        tagName: 'li',
        className: 'dd-item dd3-item',
        templateCourseContent: _.template( ($('#item-attachment-theme-tpl').html() || '') ),
        templateConfirm: _.template( ($('#course-attachment-delete-tpl').html() || '') ),
        events: {
            'click .edit-course-content': 'onEdit',
            'click .active-course-content-theme': 'onModalConfirm',
            'click .inactive-course-content-theme': 'onModalConfirm',
        },
		parameters: {
		   template: 'templateCourseContent'
		},
        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$el.data('codigo_contenido_curso', this.model.get('codigo_contenido_curso'));
            this.$el.data('orden_contenido_curso', this.model.get('orden_contenido_curso'));

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
			this.$el.html( this[this.parameters.template](attributes) );

            return this;
        },

        /*
        * Modal edit content
        */
        onEdit: function (e) {
            e.preventDefault();

            this.sendCourseContent = new app.CourseContentWindow({
                model: this.model,
                parameters: {
                    data:{
                        codigo_contenido_curso: this.model.get('codigo_contenido_curso'),
                    }
                }
            });

            this.sendCourseContent.render();
        },


        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                _.extend(_this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.error,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },
    });

})(jQuery, this, this.document);

/**
* Class CourseCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseCreateEditView = Backbone.View.extend({
        el: '#course-content',
        templateUrlExternal: _.template( ($('#url-external-course-tpl').html() || '') ),
        events: {
            'submit #form-course': 'addCourse',
            'change #codigo_orientacion_curso': 'onFields',
            'apply.daterangepicker #fecha_apertura_curso': 'onDate'
        },
        parameters: {
            codigo_curso: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            if(this.model.id){
                this.fieldsShow(this.$el.find('#codigo_orientacion_curso').val());
            }

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            // references
            this.$wrapperCourseThemes = this.$('#wrapper-render-themes');

            // Initialize attributes
            this.$formCreate = this.$('#form-course');
            this.$formAddThemes = this.$('#form-add-themes-course');
            this.$wrapperImgToCrop = this.$('#wrap-course-uploader-tocrop');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            // render uploader and cropper of image
            this.setImgUploaderCrop();
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.datepickerTrigger == 'function' ){
                window.initComponent.datepickerTrigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            this.courseThemeView = new app.CourseThemeView({
                el: this.$wrapperCourseThemes,
                model: this.model,
                collection: this.collection
            });

            this.courseThemeView.render();

            if( this.$('#section-channel-content').length > 0 ){
                // Render multiselect channel content
                this.channelContentView = new app.ChannelContentView({
                    el: this.$('#section-channel-content'),
                    parameters:{
                        id_contenido: this.model.get('codigo_curso'),
                        tipo_contenido: window._tp.getModule['course']
                    }
                });
            }
        },

        // Event change field
        onFields: function (e) {
            e.preventDefault();
            this.fieldsShow($(e.target).val());
        },

        // Render section url external and survey
        fieldsShow: function (param) {
            var urlExternalProgram = this.$el.find('#url-external-course');

            if( param == window._tp.courseOrientation['external'] ){
                urlExternalProgram.html( this.templateUrlExternal );
            }

            if( param == window._tp.courseOrientation['internal'] ){
                $('#url-external-section').remove();
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('curso.edit',{curso: this.model.get('codigo_curso')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /**
        * Add new course
        */
        addCourse: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true, patch: true} );
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-course'),
				imgCrop: this.$('#img-course-tocrop'),
				previewImg: this.$('#course-preview-tocrop'),
				uploaderImg: this.$('#uploader-course-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
					maxWidthImg : 770 * 4,
					maxHeightImg : 500 * 4,
					minWidthImg : 770,
                    minHeightImg : 500
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-course')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {

                            if( resp.success ){
                                _this.$('[name="imagen_curso"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                messages: window._tp.messages,
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		},

        onDate: function (e) {
            e.preventDefault();

            var initDate = $(e.target).val();

            $('#fecha_cierre_curso').daterangepicker({
                startDate: initDate,
                minDate: initDate,
                singleDatePicker: true,
                locale: {
                    format: 'YYYY-MM-DD'
                }
            });
        }
   });

})(jQuery, this, this.document);

/**
* Class CourseItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseItemView = Backbone.View.extend({
        tagName: 'li',
        template: _.template( ($('#course-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-course-tpl').html() || '') ),
        events: {
            'click .btn-active': 'onModalConfirm',
            'click .btn-inactive': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );
            return this;
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );

                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class CourseListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseListView = Backbone.View.extend({
        el: '#course-content',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // initialize reference to elements
            this.$formFilter = this.$('#form-course-filter');
            this.$postsWrap = this.$('#tp_list-content-article');
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$blockFiltersMenu = this.$('#content-form-course-filter');
            this.$noResults = this.$('#article-list > .no-results-filter');

			// set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': '#form-course-filter',
						'data': _this.parameters.dataFilter
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // Events Listeners
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.on('getdata', this.getData);
        },

        render: function () {
            var _this = this;

            // set block filter
			this.$blockFiltersMenu.each(function(index, el) {
				var blockFilterMenu = new app.FilterData({
					el: el,
					collection: _this.collection,
					parameters: {
						'nameForm': _this.$formFilter,
						'callBackFilter': function (newDataFilter) {

                            // navigate to route
                            app.AppRouter.navigate(
                                Route.route('curso.index'),
                                {trigger: false, replace: true}
                            );
                            _this.getData(newDataFilter, true);
                        },
                        'dataFilter': _.extend({}, _this.parameters.dataFilter)
					}
				});
			});
        },

        /**
        * get reset data
        * @param dataFilter Object
        * @param replace Boolean
        */
        getData: function  (dataFilter, replace) {

            dataFilter || (dataFilter = {});
            replace || (replace = false);

            // if data replaced to override dataFilter
            if(replace) {
                _.extend(this.parameters.dataFilter, _.omit(this.parameters.dataFilter, function (value, key, object) {
                    if( !_.findKey(dataFilter, key) ) {
                        delete object[key];
                    }
                    return !_.findKey(dataFilter, key);
                }), dataFilter);
            }else{
                _.extend(this.parameters.dataFilter, dataFilter);
            }

            var passedPage = parseInt(this.parameters.dataFilter.page),
                firstPage = this.collection.state.firstPage,
                pageSize = this.collection.state.pageSize;

            // Calculate passed page from query params
            passedPage = !_.isNaN(passedPage) ? (firstPage && passedPage) || passedPage - 1 : firstPage;

            this.collection.getPage(passedPage, {
                reset: true,
                data: _.clone(this.parameters.dataFilter)
            });
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object courseModel Model instance
		*/
		addOne: function (courseModel) {

		    var view = new app.CourseItemView({
				model: courseModel,
				parameters: {
					dataFilter: this.parameters.dataFilter
				}
			});

			this.$postsWrap.append( view.render().el );

            if( (this.collection.indexOf(courseModel) + 1) >= this.collection.length ) {
                this.ready();
            }
		},

		/**
		* Render all view Course of the collection
		*/
		addAll: function () {
            if(!this.collection.length) {
                this.$noResults.show();
                window.Misc.removeSpinner({'wrap': this.$postsWrap});
            }else {
                this.$noResults.hide();
            }

			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {

			window.Misc.setSpinner( this.$postsWrap );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {

			window.Misc.removeSpinner({
				'wrap': this.$el,
				'direct': false
			});

			window.Misc.removeSpinner({'wrap': this.$postsWrap})

			// set result count
			this.resultCount(this.collection.state);
		},

		/**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {
            var fromResult = 0,
                toResult = 0;

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

            if(this.collection.state.totalPages){
                fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1;
            }

			toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class CourseThemeView extends of Backbone View
* @author TuProyecto || Desarrolladora : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CourseThemeView = Backbone.View.extend({
        template: _.template( ($('#item-theme-course-tpl').html() || '') ),
        events: {
            'submit #form-add-themes-course' : 'onAddTheme',
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Reference to elements
            this.$wrapperThemes = this.$('#accordion');

            // Events Listener
            this.listenTo( this.collection, 'change', this.render );
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.listenTo( this.collection, 'request', this.loadSpinner );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {
            this.$formAddThemes = this.$('#form-add-themes-course');
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.validateForm == 'function' ){
                window.initComponent.validateForm();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object courseTheme Model instance
		*/
		addOne: function (courseTheme) {

            var view = new app.CourseThemeListView({
				model: courseTheme,
				parameters: _.extend(this.parameters, {
					template: 'templateThemeCourse'
				})
			});

			this.$wrapperThemes.append( view.render().el );

            this.resetFields( this.$formAddThemes.find('[name="fields_themes_course"]') );
		},

        /**
		* Render all view Course of the collection
		*/
		addAll: function () {
			this.$wrapperThemes.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* add new development activity
		*/
		onAddTheme: function (e) {
			e.preventDefault();

			var _this = this,
                data = window.Misc.formToJson(this.$formAddThemes),
				newData = _.pick(data, 'nombre_tema_curso', 'objetivo_tema_curso');
			newData['codigo_curso'] = this.model.get('codigo_curso');

            this.collection.create(newData, {success: function(model, resp, opts){

                window.Misc.removeSpinner({
                    'wrap': this.$el,
                    'direct': false
                });

                // response success or error
                var type = resp.success ? 'success' : 'alert',
                    text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                        : resp.errors;

                if( _.isObject( resp.errors ) ){

                    var listError = '<ul>';

                    $.each(resp.errors, function(field, item) {
                         listError += '<li>'+ item[0] +'</li>';
                    });
                    listError += '</ul>';

                    text = listError;
                }

                var config = {
                    'text': text,
                    'type': type
                }
                _.extend(_this.configAlert, config);

                //complete proccess
                if( resp.success !== undefined ){
                    if( resp.success ){
                        window.Misc.showAlertBox( _.extend({title:'Mensaje'}, _this.configAlert) );
                    }else{
                        window.Misc.showAlertBox( _.extend({title:'Información'}, _this.configAlert) );
                    }
                }
            }.bind(this)});
		},

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$wrapperThemes );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
            $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio').val('').removeAttr();

			this.ready();
		}
   });

})(jQuery, this, this.document);

/**
* Class CourseThemeListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.CourseThemeListView = Backbone.View.extend({
        templateThemeCourse: _.template( ($('#item-theme-course-tpl').html() || '') ),
        templateConfirm: _.template( ($('#course-theme-delete-tpl').html() || '') ),
		events: {
            'change .dd': 'onGetNestable',
            'click .active-theme': 'onModalConfirm',
            'click .inactive-theme': 'onModalConfirm',
            'click .attachment-accordion': 'onGetAttachment',
            'click .add-attachment-theme': 'onModalAttachment'
		},
		parameters: {
		   template: 'templateThemeCourse'
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

            // Collection attachments
            this.courseContentList = new app.CourseContentList();
            this.courseContentList.comparator = 'orden_contenido_curso';

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
			this.listenTo( this.courseContentList, 'add', this.addCourseContent );
			this.listenTo( this.courseContentList, 'reset', this.addCourseContents );
            this.listenTo( this.courseContentList, 'request', this.loadSpinner );
            this.listenTo( this.courseContentList, 'sync', this.responseServer );
		},

		// view render
		render : function () {
			var attributes = this.model.toJSON();
			this.$el.html( this[this.parameters.template](attributes) );

            // Reference to elements
            this.$wrapperContent = this.$('#nestable');

			return this;
		},

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configNestable == 'function' ){
                window.initComponent.configNestable();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
        * Change position
        */
        onGetNestable: function (e) {
            var _this = this;
            var sortedItems = $(e.target).nestable('serialize');

            _.each(sortedItems, function (sortItem, indx) {
                sortItem.orden_contenido_curso = indx + 1;
            });

            $.post( window.Misc.urlFull( Route.route('curso.tema.contenido.orden') ), {
                '_token': $('meta[name=csrf-token]').attr('content'),
                data: sortedItems
            }).success( function (resp){

                window.Misc.removeSpinner({
                    wrap: _this.$el,
                    direct: false
                });

                //complete proccess
                if( resp.success !== undefined ) {
                    if( resp.success ){
                        window.Misc.showAlertBox({
                            text: resp.message,
                            type: 'success',
                            closeTime: 5000
                        });

                        // Sort new collection
                        _this.courseContentList.set(sortedItems, {merge:true, add:false, remove:false});
                    }else {
                        window.Misc.showAlertBox({
                            text: resp.errors,
                            type: 'alert',
                            closeTime: 5000
                        });

                        // Sort initial collection
                        _this.addCourseContents();
                    }
                }
            });

        },

        /**
		* Render view comment by model
		* @param Object coursecontent Model instance
		*/
		addCourseContent: function (coursecontent) {

            var view = new app.CourseContentItemView({
				model: coursecontent,
				parameters: {
					template: 'templateCourseContent'
				}
			});

			this.$wrapperContent.find('ol').append( view.render().el );
            this.ready();
		},

        /**
		* Render all view Course of the collection
		*/
		addCourseContents: function () {
			this.$wrapperContent.find('ol').html('');
			this.courseContentList.forEach( this.addCourseContent, this );
		},

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /**
        * Modal course content
        */
		onModalAttachment: function (e) {
			e.preventDefault();

            // Course content model
            this.courseContentModel = new app.CourseContentModel();
            this.listenToOnce( this.courseContentModel, 'change:codigo_contenido_curso', function (model) {
                this.courseContentList.add(model);
            });

            this.sendCourseContent = new app.CourseContentWindow({
                model: this.courseContentModel,
                parameters: {
                    data:{
                        codigo_tema_curso: this.model.get('codigo_tema_curso')
                    }
                }
            });

            this.sendCourseContent.render();
		},

        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.error,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },

        /*
        * Get collection from theme
        */
        onGetAttachment: function (e){
            e.preventDefault();

            var ariaExpanded = $(e.currentTarget).attr('aria-expanded');

            if( ariaExpanded == 'false' ){
                this.courseContentList.fetch({
                    data: {themeCourse: this.model.get('codigo_tema_curso')},
                    reset: true
                });
            }
        }

	});

})(jQuery, this, this.document);

/**
* Class DiscussionView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionView = Backbone.View.extend({
        el: '#discussion-content',
        tagName: 'article',
        className: 'discussion-post-box',
        template: _.template( ($('#discussion-tpl').html() || '') ),
        templateComments: _.template( ($('#discussion-item-tpl').html() || '') ),
        events: {
            'submit .form-comment-discussion': 'onStoreComment',
            'click .discussion-post-hide': 'onHide',
            'click .post-footer-box .show-user-likes': 'onShowUserLikes'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init Attributes
            this.$wrapperPosts = $('#wrapper-posts-discussion');
            this.collectionComments = new app.DiscussionCommentsList();
            this.discussionParticipantsList = new app.DiscussionParticipantsList();
            this.likeList = new app.LikeList();
            this.$modalBase = $('#modal-base-tp');

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };
            // Events Listener
            this.listenTo( this.model, 'change:id_discucion', this.render );
            this.listenTo( this.model, "change:contador_comentarios_discucion", this.incrementComments );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.collectionComments, 'add', this.countNewComment );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function () {

            this.attributes = this.model.toJSON();

            this.$el.html( this.template(this.attributes ) )

            // link show more
            window.Misc.showMore({'container': this.$containerMore, 'maxlen': 260});

            // overwrite model id attribute
            if( this.model.changed.id_discucion !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_discucion';
                this.model.set( {'codigo_discucion': this.model.get('codigo_discucion')}, {'silent':true} );

                // reference to views
                this.renderDiscussionComments();
                this.referenceViews();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // trigger libraries
            if( _.has($.fn, 'foundation') ) {
            	$(document).foundation('abide', 'reflow');
            }

            // reload plugins
            if( typeof window.initComponent.initConfigForm == 'function' )
            	window.initComponent.initConfigForm();
        },

        /**
        * Reference to views
        */
        referenceViews: function () {

            this.$wrapperParticipants = this.$('#participant-discussion');
            this.$formComment = this.$('.form-comment-discussion');
            this.$commentsList = this.$('.comments-discussion-list');
            this.$dataCountComments = this.$('.data-count-comments');
            this.$containerMore = this.$('.container-more');
            this.$likeLink = this.$('.post-footer-box .TPlikelink');

            this.$countLikes = this.$('.post-footer-box .data-count-likes');

            this.$el.find('.discussion-comments-box').slideToggle(100);
            this.$el.find('.comments-discussion-list').slideToggle(100);

            // instance of user participants discussion view
            this.discussionParticipantsListView = new app.DiscussionParticipantsListView({
                el: this.$wrapperParticipants,
                collection: this.discussionParticipantsList,
                parameters: {
                    'discussion': this.model.get('codigo_discucion')
                }
            });

            //to render like link for post
            this.likeLinkView = new app.LikeView({
                el: this.$likeLink,
                collection: this.likeList,
                attributes: {
                    'data-srcparams': this.model.get('srcparams')
                }
            });
            this.likeLinkView.$countLikes = this.$countLikes;

            // to render view of the comment list
            this.viewComments = new app.DiscussionCommentListView({
                el: this.$commentsList,
                collection: this.collectionComments,
                parameters: {
                    fecha_discusion: this.model.get('fecha_discusion'),
                    unique_view: true,
                    dataFilter: {
                        'codigo_discucion': this.model.get('codigo_discucion')
                    }
                }
            });

            if( !this.collectionComments.length ){
                this.viewComments.render();
                this.viewComments.trigger('getdata');
                return;
            }
        },

        /*
        * Remove View Element
        */
        remove: function(){

            var _this = this;
            this.$el.fadeOut('normal', function (){
                _this.$el.remove();
            });
            url = document.url + this.attributes['origin']['url_origen'];
            return window.Misc.redirect(url);
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        /**
        * hides discussion post
        */
        onHide: function (e) {
            e.preventDefault();

            var _this = this,
            	cancelConfirm = new app.ConfirmWindow({
            		model: this.model,
	                parameters: {
	                    template: _.template($("#discussion-confirm-hide-tpl").html() || ""),
	                    titleConfirm: "Eliminar Entrada"
	                }
	            });

            cancelConfirm.render();
        },

        /**
        * show user likes
        */
        onShowUserLikes: function (e) {
            e.preventDefault();

            // to render view user likes
            this.viewUserLikes = new window.app.UserLikesListView({
                attributes: {
                    'data-srcparams': this.model.get('srcparams')
                }
            });
            this.$modalBase.find('.content-modal').html( this.viewUserLikes.render().el );
            this.$modalBase.find('.content-modal').append( this.viewUserLikes.$wrapViewMore );

            this.$modalBase.foundation('reveal','open');
        },

        /**
        * Count the new commnet
        */
        countNewComment: function () {
            var count = parseInt( this.model.get('contador_comentarios_discucion') );
            count++;

            this.model.set( {'contador_comentarios_discucion': count} );
        },

        /**
        *  increment comments value
        */
        incrementComments: function (model, value) {
            this.$dataCountComments.html( value );
        },

        /**
        * Event for store a comment
        */
        onStoreComment: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );

            data.texto_comentario_discucion = window.Misc.stripTags(data.texto_comentario_discucion, 'a');
            data.texto_comentario_discucion = data.texto_comentario_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi, ' $&');
            data.texto_comentario_discucion = window.Misc.urlWrapLink(data.texto_comentario_discucion);

            this.collectionComments.trigger('store', data, e.target);
        },

        /**
        * render info Discussion Comments
        */
        renderDiscussionComments: function (model, value, opts) {

            this.$('#discussion-posts-wrap').html( this.templateComments(this.model.toJSON()) );
            this.ready();
        }
    });

})(jQuery, this, this.document);

/**
* Class DiscussionCommentItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionCommentItemView = Backbone.View.extend({

        tagName: 'article',
        className: 'user-comment',
        template: _.template( ($('#comment-discussion-tpl').html() || '') ),
        events: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(){

            //Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            //Initialize Reference to elements
            this.$containerMore = this.$('.container-more');

            // link show more
            window.Misc.showMore({'container': this.$containerMore, 'maxlen': 150});

            return this;
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('normal', function (){
                _this.$el.remove();
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function (model, resp, opts) {

            var $formComment = this.$el.parents('.discussion-comments-box').find('.form-comment-discussion');

            // response success or error
            var text = !resp.success ? resp.errors: '',
                type = resp.success ? 'success' : 'alert';


            if( _.isObject(resp.errors) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var config = {
                'text': text,
                'type': type
            };
            _.extend( this.configAlert, config );

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true,
                'callback': (function (conf, re, $formReset) {
                    return function () {

                        if( !re.success )
                            window.Misc.showAlertBox( conf );

                        if( re.success ){
                            $formReset[0].reset();
                            $formReset.find(':submit').removeClass('disabled');
                        }
                    }
                })(this.configAlert, resp, $formComment)
            });
        }
    });

})(jQuery, this, this.document);

/**
* Class DiscussionCommentListView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionCommentListView = Backbone.View.extend({

        className: 'comments-discussion-list',
        templateBtnMore: _.template( ($('#btn-view-more-tpl').html() || '') ),
        events: {
        },
        parameters: {
            dataFilter: {
                codigo_discucion: '',
                unique_view: false
            }
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            _.bindAll(this, 'showMore');

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({},this.parameters, opts.parameters);
            }

            //Init Attributes
            this.$wrapViewMore = $( this.templateBtnMore() );
            this.$spinnerComments = $('<div>').attr('id','spinner-load-comments');

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'store', this.storeOne );
            this.listenTo( this.collection, 'request', this.loadSpinner);
            this.listenTo( this.collection, 'sync', this.responseServer);
            // this.listenTo( this.collection, 'all', this.render);

            this.$wrapViewMore.on( 'click', '.btn-view-more', this.showMore);

            this.on('getdata', this.getFirstData);
            this.collection.setSorting('id_comentario', '1');
        },

        /*
        * Render View Element
        */
        render: function(){
            if(!this.parameters['unique_view']){
                this.$el.slideToggle('normal');
            }
            this.$el.parent().append( this.$wrapViewMore );
        },

        /**
        * Render view comment by model
        * @param Object commentDiscussionModel Model instance
        */
        addOne: function (commentDiscussionModel) {

            var view = new app.DiscussionCommentItemView({
                model: commentDiscussionModel
            });

            if( commentDiscussionModel.isNew() || commentDiscussionModel.changed.id_comentario !== undefined ) {
                //anteponer
                this.$el.prepend( view.render().el );
            }else{
                //adjuntar
                this.$el.append( view.render().el );
            }
        },

        /**
        * Render all view comment of the collection
        */
        addAll: function () {

            this.$el.html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a forum comment
        * @param form element
        */
        storeOne: function ( data, form ) {
            this.collection.create( data, {patch:true, wait:true} );
            $(form).find(':submit').addClass('disabled');

        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$elmSpinner = this.$wrapViewMore;

            if( target instanceof Backbone.Collection ){
                this.$spinnerComments.appendTo( this.$elmSpinner );
            }else{
                this.$spinnerComments.prependTo( this.$elmSpinner );
            }

            window.Misc.setSpinner( this.$elmSpinner );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {
            //complete process
            window.Misc.removeSpinner({
                'wrap': this.$elmSpinner,
                'direct': false,
                'callback': (function ($spinner) {
                    return function () {
                        $spinner.remove();
                    };
                })(this.$spinnerComments)
            });

            if( this.collection.state.currentPage >= this.collection.state.lastPage){
                this.$wrapViewMore.hide();
            }else{
                this.$wrapViewMore.show();
            }
        },

        /**
        * get reset data
        *
        */
        getFirstData: function  (dataFilter) {

            dataFilter || (dataFilter = {});

            _.extend(this.parameters.dataFilter, dataFilter);

            this.$wrapViewMore.hide();
            this.collection.getFirstPage( {reset:true, data: this.parameters.dataFilter} );
        },

        /**
        * Show more comments
        */
        showMore: function (e) {
            e.preventDefault();

            if( this.collection.hasNextPage() ){
                this.collection.getNextPage( {wait:true, data: this.parameters.dataFilter} );
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class DiscussionItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionItemView = Backbone.View.extend({

        tagName: 'article',
        className: 'discussion-post-box',
        template: _.template( ($('#discussion-item-tpl').html() || '') ),
        events: {
            'submit .form-comment-discussion': 'onStoreComment',
            // 'click .discussion-post-hide': 'onHide',
            'click .show-comment-field': 'onShowField'
        },
        parameters: {
            readonly: false
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init attributes & references
            this.$wrapperPosts = $('#wrapper-posts-discussion');
            this.collectionComments = new app.DiscussionCommentsList();
            this.$modalBase = $('#modal-base-tp');

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, "change:contador_comentarios_discucion", this.incrementComments );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.collectionComments, 'add', this.countNewComment );
        },

        /*
        * Render View Element
        */
        render: function () {

            if( this.model.id === undefined || this.model.changed.contador_comentarios_discucion !== undefined )
                return this;

            var attributes = this.model.toJSON();
            attributes.readonly = this.parameters.readonly;

            this.$el.html( this.template(attributes) )

            this.$formComment = this.$('.form-comment-discussion');
            this.$commentsList = this.$('.comments-discussion-list');

            this.$dataCountComments = this.$('.data-count-comments');
            this.$containerMore = this.$('.container-more');

            // link show more
            window.Misc.showMore({'container': this.$containerMore, 'maxlen': 260});

            // to render view of the comment list
            this.viewComments = new window.app.DiscussionCommentListView({
                el: this.$commentsList,
                collection: this.collectionComments,
                parameters: {
                    dataFilter: {
                        'codigo_discucion': this.model.get('codigo_discucion')
                    }
                }
            });

            return this;
        },

        /**
        * Show comment field
        */
        onShowField: function (e) {

            e.preventDefault();

            this.showField();
            this.$formComment.find('.comment-discussion').focus();
        },
        /**
        * Show comments
        */
        showField: function () {
            this.$el.find('.discussion-comments-box').slideToggle(100);
            if( !this.collectionComments.length ){
                this.viewComments.render();
                this.viewComments.trigger('getdata');
                return;
            }

            this.viewComments.render();
        },

        /*
        * Remove View Element
        */
        remove: function(){

            var _this = this;
            this.$el.fadeOut('normal', function (){
                _this.$el.remove();
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function (target, resp, opts) {

            // response success or error
            var text = !resp.success ? resp.errors: '',
                type = resp.success ? 'success' : 'alert';


            if( _.isObject(resp.errors) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var config = {
                'text': text,
                'type': type
            };
            _.extend( this.configAlert, config );

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$wrapperPosts,
                'direct': false,
                'callback': (function (conf, re, $wrap) {
                    return function () {
                        $wrap.find('#spinner-load-posts').remove();

                        if( !re.success )
                            window.Misc.showAlertBox( conf );

                        if( re.success ){
                        	$wrap.find('#spinner-load-posts').remove();
                        }
                    }
                })(this.configAlert, resp, this.$wrapperPosts)
            });
        },

        /**
        * hides discussion post
        */
        onHide: function (e) {
            e.preventDefault();

            var _this = this,
            	cancelConfirm = new app.ConfirmWindow({
            		model: this.model,
	                parameters: {
	                    template: _.template($("#discussion-confirm-hide-tpl").html() || ""),
	                    titleConfirm: "Eliminar Entrada"
	                }
	            });

            cancelConfirm.render();
        },

        /**
        * Count the new commnet
        */
        countNewComment: function () {
            var count = parseInt( this.model.get('contador_comentarios_discucion') );
            count++;

            this.model.set( {'contador_comentarios_discucion': count} );
        },

        /**
        *  increment comments value
        */
        incrementComments: function (model, value) {
            this.$dataCountComments.html( value );
        },

        /**
        * Event for store a comment
        */
        onStoreComment: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );

            data.texto_comentario_discucion = window.Misc.stripTags(data.texto_comentario_discucion, 'a');
            data.texto_comentario_discucion = data.texto_comentario_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi, ' $&');
            data.texto_comentario_discucion = window.Misc.urlWrapLink(data.texto_comentario_discucion);

            this.collectionComments.trigger('store', data, e.target);
        }
    });

})(jQuery, this, this.document);

/**
* Class DiscussionListView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.DiscussionListView = Backbone.View.extend({

        el: '#wrapper-posts-discussion',
        templateBtnMore: _.template( ($('#btn-view-more-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            readonly: false,
        	formDiscussion: '',
        	postsWrap: '#discussion-posts-wrap',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
            _.bindAll(this, 'showMore');

            // Extend options parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init attributes and references
            this.$wrapViewMore = $( this.templateBtnMore() );
            this.$postsWrap = this.$( this.parameters['postsWrap'] );

            this.$textDiscussion = this.$('#texto_discucion');
            this.$noResults = this.$('.no-results-filter');
            this.$spinnerPosts = $('<div>').attr('id','spinner-load-posts');
            this.pageOld = this.collection.state.currentPage;

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'store', this.storeOne );
            this.listenTo( this.collection, 'request', this.loadSpinner);
            this.listenTo( this.collection, 'sync', this.responseServer);
            this.listenTo( this.collection, 'all', this.render);

            // customize events
            this.on('getdata', this.getFirstData);
            this.$wrapViewMore.on( 'click', '.btn-view-more', this.showMore);

            this.trigger('getdata');
        },

        /*
        * Render View Element
        */
        render: function(){

            if( this.collection.length )
                this.$noResults.css('display', 'none');

            this.$el.append( this.$wrapViewMore );

            // renference to elements
            this.$formDiscussion = this.$(this.parameters['formDiscussion']);

            // delegate events
            var delegatesEvents = {};
            delegatesEvents[ 'submit '+ this.parameters['formDiscussion'] ] = 'onStore';
            this.delegateEvents(delegatesEvents);

            return this;
        },

        /**
        * get reset data
        *
        */
        getFirstData: function  (dataFilter, replace) {
            dataFilter || (dataFilter = {});
			replace || (replace = false);

            this.$wrapViewMore.hide();

			if(replace) {
				this.parameters.dataFilter = dataFilter;
			}else{
				_.extend( this.parameters.dataFilter, dataFilter );
			}

			this.collection.getFirstPage( {reset:true, data:_.clone(this.parameters.dataFilter)} );
			this.pageOld = this.collection.state.currentPage;
        },

        /**
        * Render view comment by model
        * @param Object discussionModel Model instance
        */
        addOne: function (discussionModel) {

            var view = new app.DiscussionItemView({
                model: discussionModel,
                parameters: {
                    readonly: this.parameters.readonly
                }
            });

            if( discussionModel.isNew() ) {
                this.$postsWrap.prepend( view.render().el );
            }else{
                this.$postsWrap.append( view.render().el );
            }
        },

        /**
        * Render all view comment of the collection
        */
        addAll: function () {

            this.$postsWrap.html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a forum comment
        * @param form element
        */
        storeOne: function ( data ) {

            this.collection.create( data, {patch:true, wait:false} );
            // window.Misc.setSpinner( this.$formDiscussion );
        },

        /**
        * Store posts
        */
        onStore: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );


            // extend with data filters
            _.extend(data, this.parameters.dataFilter);

            data.texto_discucion = window.Misc.stripTags( data.texto_discucion, 'a' );
            data.texto_discucion = data.texto_discucion.replace(/(\&nbsp;|<[a-z\?\!\/]([a-z0-9\_\:\.])*(\s[^>]*)?(>|$))/gi, ' $&');
            data.texto_discucion = window.Misc.urlWrapLink( data.texto_discucion );

            this.collection.trigger('store', data);
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            this.$elmSpinner = this.$wrapViewMore;

            if( target instanceof Backbone.Collection ){

                this.$spinnerPosts.appendTo( this.$elmSpinner );
            }else{

                this.$spinnerPosts.prependTo( this.$elmSpinner );
            }

            window.Misc.setSpinner( this.$elmSpinner );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( !target.length )
                this.$noResults.fadeIn('fast');

            // complete process
            window.Misc.removeSpinner({
                'wrap': this.$elmSpinner,
                'direct': false,
                'callback': (function ($formDiscussion, $elSpinner) {
                    return function () {
                        $formDiscussion.find( '[name="texto_discucion"]' ).val('');
                        $elSpinner.remove();
                    };
                })(this.$formDiscussion, this.$spinnerPosts)
            });

            if( this.collection.state.currentPage >= this.collection.state.lastPage){
                this.$wrapViewMore.hide();
            }else{
                this.$wrapViewMore.show();
            }
        },

        /**
        * Show more discussion program
        */
        showMore: function (e) {
            e.preventDefault();

            if( this.collection.hasNextPage() ){
                this.collection.getNextPage( {wait:true, data: this.parameters['dataFilter']} );
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class EditingView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EditingView = Backbone.View.extend({

        el: '#project-content',
        events: {
            'click .edit-field': 'onOpenEditForm'
        },
        parameters: {
            callback: null
        },
        renderTo: null,

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extend parameters
            if(!_.isUndefined(opts) && _.isObject(opts.parameters))
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attributes
            this.editForms = {
                'form-textarea': {'nameView': 'textareaEditView', 'nameClassView': 'TextareaEditView', 'renderTo': '#edit-textarea-container .field-editing'},
                'form-select': {'nameView': 'selectEditView', 'nameClassView': 'SelectEditView', 'renderTo': '#edit-select-container .field-editing'},
                'form-datepicker': {'nameView': 'datepickerEditView', 'nameClassView': 'TypeFieldEditView', 'renderTo': '#edit-datepicker-container .field-editing'},
                'form-number': {'nameView': 'numberEditView', 'nameClassView': 'TypeFieldEditView', 'renderTo': '#edit-number-container .field-editing'},
                'form-text': {'nameView': 'textEditView', 'nameClassView': 'TypeFieldEditView', 'renderTo': '#edit-text-container .field-editing'}
            };

            var _this = this;

            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            $(this.el).off('click', '.edit-field');
            this.delegateEvents({
                'click .edit-field': 'onOpenEditForm'
            });

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            //
        },

        /**
        * open edit form
        */
        onOpenEditForm: function (e) {
            e.preventDefault();

            var nameFormTmpl = '',
                $editField = $(e.currentTarget),
                params = {
                    parameters: { callback: this.parameters.callback }
                };

            if( $editField.data('edit-template') ) {
                nameFormTmpl = $editField.data('edit-template');
            }
            this.renderTo = $editField.data('edit-renderto');

            if( $editField.data('edit-attr') ) {
                params['parameters']['attrField'] = $editField.data('edit-attr');
            }

            if( $editField.data('edit-type') ) {
                params['parameters']['typeField'] = $editField.data('edit-type');
            }

            // switch form template
            this.swicthEditForm(nameFormTmpl, params);
        },

        /**
        * switch for edit forms
        * @param String nameForm
        */
        swicthEditForm: function (nameForm, params) {
            nameForm || (nameForm = '');
            params || (params = {});

            var _this = this;

            var toRenderView = {
                'form-textarea' : function() {
                    _this.renderViewToEdit('form-textarea', params);
                },

                'form-select' : function() {
                    _this.renderViewToEdit('form-select', params);
                },

                'form-datepicker' : function() {
                    params['parameters']['typeField'] || (params['parameters']['typeField'] = 'datepicker');
                    _this.renderViewToEdit('form-datepicker', params);
                },

                'form-number' : function() {
                    params['parameters']['typeField'] || (params['parameters']['typeField'] = 'number');
                    _this.renderViewToEdit('form-number', params);
                },

                'default' : function() {
                    params['parameters']['typeField'] || (params['parameters']['typeField'] = 'text');
                    _this.renderViewToEdit('form-text', params);
                }
            };

            if (toRenderView[nameForm]) {
                toRenderView[nameForm]();
            } else {
                toRenderView['default']();
            }
        },

        /**
        * to render edit view
        * @param String nameForm
        * @param Object params
        */
        renderViewToEdit: function (nameForm, params) {
            params || (params = {});

            var config = {
                model: this.model
            };
            _.extend( config, params );

            // if it exists form template
            if( this.editForms[nameForm] ) {

                if( this[this.editForms[nameForm].nameView] instanceof Backbone.View ){
                    this[this.editForms[nameForm].nameView].stopListening();
                    this[this.editForms[nameForm].nameView].undelegateEvents();
                }

                if( window.app[this.editForms[nameForm].nameClassView] !== undefined ) {

                    this[this.editForms[nameForm].nameView] = new window.app[this.editForms[nameForm].nameClassView]( config );
                    // set view inside container
                    if( this.renderTo ) {
                        this.$(this.renderTo).html( this[this.editForms[nameForm].nameView].render().el );
                        this.renderTo = null;

                    }else if( this.editForms[nameForm].renderTo ){
                        this.$(this.editForms[nameForm].renderTo).html( this[this.editForms[nameForm].nameView].render().el );
                    }else {
                        this[this.editForms[nameForm].nameView].render();
                    }

                    // render tags
                    if( typeof this[this.editForms[nameForm].nameView].renderTagsPost == 'function' )
                        this[this.editForms[nameForm].nameView].renderTagsPost();

                    if( typeof this[this.editForms[nameForm].nameView].renderImportTags == 'function' )
                        this[this.editForms[nameForm].nameView].renderImportTags();

                    // fire plugins
                    if( typeof window.initComponent.select2Trigger == 'function' && _.has($.fn, 'select2') ) {
                        window.initComponent.select2Trigger();
                    }

                    if( typeof window.initComponent.datepickerTrigger == 'function' ) {
                        window.initComponent.datepickerTrigger();
                    }

                    this.$(':input[data-inputmask]').inputmask();
                }
            }
        }
    });

})(jQuery, this, this.document);

/**
* Class SelectEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.SelectEditView = Backbone.View.extend({

        tagName: 'div',
        className: 'edit-form',
		template: _.template( ($('#edit-form-select-field-tpl').html() || '') ),
		events: {
            'submit #form-edit-select-field': 'onEditForm',
            'change .edit-field-text': 'onEditForm',
            'keydown .edit-field-text': 'revertOnEscape'
		},
		parameters: {
            callback: null,
            attrField: ''
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );

            // Config alert
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };
		},

		// view render
		render : function () {
            var attributes = this.model.toJSON();
            attributes['attrField'] = this.parameters.attrField;

            this.$el.html( this.template(attributes) );

            // Initialize references
            this.$editFieldTxt = this.$('.edit-field-text');
            this.$formEdit = this.$('#form-edit-select-field');

            return this;
		},

        /**
        * update user fields
        */
        onEditForm: function (e) {
            e.preventDefault();
            var _this = this;

            // if it is not editing
            if( !this.$el.parents('.editable-item').hasClass('editing') ){
                return;
            }

            // if the value was not modified
            var data = window.Misc.formToJson( this.$formEdit );
            if( data[this.parameters.attrField] == this.model.get(this.parameters.attrField) && this.$formEdit.parsley().isValid() ){
                this.close();
                this.$editFieldTxt.blur();

                return;
            }

            if( this.$formEdit.parsley().isValid() ) {
                this.model.save(data, {patch:false, wait:true, success: function(model, resp, opts){
                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                                    (resp.message !== undefined ? resp.message : '')
                                    : resp.errors;

                    if( _.isObject( resp.errors ) ) {
                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    };
                    _.extend( _this.configAlert, config );

                    if( resp.success ) {
                        if(resp.message) {
                            window.Misc.showAlertBox( _this.configAlert );
                        }

                        // return callback
                        if( ({}).toString.call(_this.parameters.callback).slice(8,-1) === 'Function' )
                            _this.parameters.callback( resp );

                    }else {
                        window.Misc.showAlertBox( _this.configAlert );
                    }
                }});
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of server
        */
        responseServer: function ( target, resp, opts ) {
            if( resp.success ) {
                this.close();
            }
        },

        /**
        * revert with scape key
        */
        revertOnEscape: function  (e) {
            if( e.which === 27 ){
                this.close();
                this.$editFieldTxt.blur();
            }
        },

        /**
        * close text edit form
        */
        close: function () {
            this.$el.parents('.editable-item').removeClass('editing');
            this.$editFieldTxt.find('options[value="'+ this.model.get(this.parameters.attrField) +'"]').attr('selected', true);
        }
	});

})(jQuery, this, this.document);

/**
* Class TextareaEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.TextareaEditView = Backbone.View.extend({

        tagName: 'div',
        className: 'edit-form',
		template: _.template( ($('#edit-form-textarea-field-tpl').html() || '') ),
		events: {
            'submit #form-edit-textarea-field': 'onEditForm',
            'blur .edit-field-text': 'onEditForm',
            'keydown .edit-field-text': 'revertOnEscape'
		},
		parameters: {
            callback: null,
            attrField: ''
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };
		},

		// view render
		render : function () {
            var attributes = this.model.toJSON();
            attributes['attrField'] = this.parameters.attrField;

            this.$el.html( this.template(attributes) );

            // Initialize references
            this.$editFieldTxt = this.$('.edit-field-text');
            this.$formEdit = this.$('#form-edit-textarea-field');

            return this;
		},

        /**
        * update user fields
        */
        onEditForm: function (e) {
            e.preventDefault();
            var _this = this;

            // if it is not editing
            if( !this.$el.parents('.editable-item').hasClass('editing') ){
                return;
            }

            // if the value was not modified
            var data = window.Misc.formToJson( this.$formEdit );
            if( window.Misc.trim(data[this.parameters.attrField]) == window.Misc.trim(this.model.get(this.parameters.attrField)) && this.$formEdit.parsley().isValid() ){

                this.close();
                this.$editFieldTxt.blur();

                return;
            }

            if( this.$formEdit.parsley().isValid() ) {

                this.model.save(data, {patch:false, wait:true, success: function(model, resp, opts) {
                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                                    (resp.message !== undefined ? resp.message : '')
                                    : resp.errors;

                    if( _.isObject( resp.errors ) ) {
                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    };
                    _.extend( _this.configAlert, config );

                    if( resp.success ) {
                        if(resp.message) {
                            window.Misc.showAlertBox( _this.configAlert );
                        }

                        // return callback
                        if( ({}).toString.call(_this.parameters.callback).slice(8,-1) === 'Function' )
                            _this.parameters.callback( resp );

                    }else {
                        window.Misc.showAlertBox( _this.configAlert );
                    }
                }});

            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of server
        */
        responseServer: function ( target, resp, opts ) {
            if( resp.success ) {
                this.close();
            }
        },

        /**
        * revert with scape key
        */
        revertOnEscape: function  (e) {
            if( e.which === 27 ){
                this.close();
                this.$editFieldTxt.blur();
            }
        },

        /**
        * close text edit form
        */
        close: function () {
            this.$el.parents('.editable-item').removeClass('editing');
            this.$editFieldTxt.val( this.model.get(this.parameters.attrField) );
            this.$editFieldTxt.trigger('autoresize');
        }
	});

})(jQuery, this, this.document);

/**
* Class TypeFieldEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.TypeFieldEditView = Backbone.View.extend({
        tagName: 'div',
        className: 'edit-form',
		template: _.template( ($('#edit-form-type-field-tpl').html() || '') ),
		events: {
            'submit .form-edit-type-field' : 'onEditForm',
            'keydown .edit-field-text'     : 'revertOnEscape'
		},
		parameters: {
            callback: null,
            attrField: '',
			typeField: ''
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {
            this.setElement(this.el);

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

            // delegate events
            if( this.parameters.typeField == 'datepicker' ) {
                this.events['change .edit-field-text'] = 'onEditForm';
                this.events['apply.daterangepicker .edit-field-text'] = 'onEditForm';
            }
            if( this.parameters.typeField != 'datepicker' ) {
                this.events['blur .edit-field-text'] = 'onEditForm';
            }
            this.undelegateEvents();
            this.delegateEvents( this.events );

			// Events Listener
			this.listenTo( this.model, 'change', this.render );

            // Config alert
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };
		},

		// view render
		render : function () {
            var attributes = this.model.toJSON();
            attributes['attrField'] = this.parameters.attrField;
            attributes['typeField'] = this.parameters.typeField;

            this.$el.html( this.template(attributes) );

            // Initialize references
            this.$editFieldTxt = this.$('.edit-field-text');
            this.$formEdit = this.$('.form-edit-type-field');

            return this;
		},

        /**
        * update user fields
        */
        onEditForm: function (e) {
            e.preventDefault();
            var _this = this;

            // if it is not editing
            if( !this.$el.parents('.editable-item').hasClass('editing') ){
                return;
            }

            // if the value was not modified
            var data = window.Misc.formToJson( this.$formEdit );
            if( window.Misc.trim(data[this.parameters.attrField]) == window.Misc.trim(this.model.get(this.parameters.attrField)) && this.$formEdit.parsley().isValid() ){
                this.close();
                this.$editFieldTxt.blur();

                return;
            }

            if( this.$formEdit.parsley().isValid() ) {
                this.model.save(data, {patch:false, wait:true, success: function(model, resp, opts){
                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                                    (resp.message !== undefined ? resp.message : '')
                                    : resp.errors;

                    if( _.isObject( resp.errors ) ) {
                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    };
                    _.extend( _this.configAlert, config );

                    if( resp.success ) {
                        if(resp.message) {
                            window.Misc.showAlertBox( _this.configAlert );
                        }

                        // return callback
                        if( ({}).toString.call(_this.parameters.callback).slice(8,-1) === 'Function' )
                            _this.parameters.callback( resp );

                    }else {
                        window.Misc.showAlertBox( _this.configAlert );
                    }
                }});
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of server
        */
        responseServer: function ( target, resp, opts ) {
            if( resp.success ) {
                this.close();
            }
        },

        /**
        * revert with scape key
        */
        revertOnEscape: function  (e) {
            if( e.which === 27 ){
                this.close();
                this.$editFieldTxt.blur();
            }
        },

        /**
        * close text edit form
        */
        close: function () {
            this.$el.parents('.editable-item').removeClass('editing');
            this.$editFieldTxt.val( this.model.get(this.parameters.attrField) );
            this.$editFieldTxt.trigger('autoresize');
        }
	});

})(jQuery, this, this.document);

/**
* Class AssignmentDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentDetailView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#assigment-detail-tpl').html() || '') ),
        events: {
            'submit #form-assignment-list-jury': 'onAddJury',
            'focusout #email': 'onValidateEmail'
        },
        parameters: {
            dataFilter: {},
            tab: 'general'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.emailOld = '';
            this.assignmentList = new app.AssignmentList();
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 15000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            this.$("#error-email").css('display', 'none');

            // Initialize attributes
            this.$wrapperJury = this.$('#wrapper-assignment-jury');
            this.$formJury = this.$('#form-assignment-list-jury');
            this.$fldEmail = this.$('#email');

            // overwrite model id attribute
            if( this.model.changed.codigo_usuario !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_usuario';
                this.model.set({'codigo_usuario': this.model.get('codigo_usuario')},{'silent':true});
            }
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            // instance of jury assignment view
            this.assignmentJuryListView = new app.AssignmentJuryListView({
                el: this.$wrapperJury,
                collection: this.assignmentList,
                parameters: {
                    asignacion_especialidad: this.model.get('asignacion_especialidad'),
                    codigo_registro_fase_usuario: this.model.get('codigo_registro_fase_usuario')
                }
            });

            this.assignmentJuryListView.render();
            this.assignmentList.fetch({ data: {'register':this.model.get('codigo_registro_fase_usuario')}, reset:true });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        /**
        * add jury to the assignment evaluation
        */
        onAddJury: function (e) {
            e.preventDefault();

            // evaluate the form using generic validaing
            if( !validator.checkAll($(e.target)) )
                return false;

            // validate email exits
            $.when( this.onValidateEmail() ).done(function (resp) {
                var data = window.Misc.formToJson(e.target);

                if(resp.success) this.assignmentList.trigger('store', data, $(e.target));
            }.bind(this));
        },

        /**
        * validate email
        */
        onValidateEmail: function (e) {

            var _this = this,
                $elField = e !== undefined ? $(e.currentTarget) : this.$('#email'),
                email = $elField.val(),
                sendData = {
                    'email': email
                };

            return this.validateEmail(sendData, function (respState, respAlert, resp) {

                window.Misc.removeSpinner({
                    'wrap': _this.$formJury,
                    'direct': true
                });

                if( !respState ){
                    validator.mark($elField, 'El email ingresado no existe');
                }else{
                    validator.unmark($elField);
                }

                this.emailOld = email;
            });
        },

        /**
        * validate E-mail of the team project
        * @param String email
        * @return Array | [Boolean, Object]
        */
        validateEmail: function (sendData, callback) {

            var _this = this,
                respReturn = true,
                configAlert = this.configAlert,
                _data = {
                    'email': ''
                };

            if( _.isObject(sendData) )
                _.extend(_data, sendData);

            if( window.Misc.isEmail(_data['email']) ) {

                window.Misc.setSpinner(_this.$formJury);
                return $.get(document.url + Route.route('usuario.valid.email'), _data, function (resp) {

                    if( resp.success !== undefined ) {

                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                   (resp.message !== undefined ? resp.message : '')
                                   : resp.errors;

                        if( _.isObject(resp.errors) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                 listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var conf = {
                            'text': text,
                            'type': type
                        };

                        _.extend(configAlert, conf);

                        if (!resp.success) {

                            respReturn = false;
                        }
                    }

                    if( typeof callback == 'function' ){
                        callback.call(null, respReturn, configAlert, resp);
                    }
                });
            }
        },

        /*
        * clean fields View Element
        */
        cleanfields: function(){

            this.$('#email').val('');
            this.$('#codigo_usuario').val('');
        }
   });

})(jQuery, this, this.document);

/**
* Class AssignmentJuryItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentJuryItemView = Backbone.View.extend({

        tagName: 'tr',
        template: _.template( ($('#assignment-jury-item-tpl').html() || '') ),
        events: {
            'click .remove-jury': 'onRemove',
            'click .edit-jury': 'onEdit'
        },
        parameters: {
            asignacion_especialidad: false
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
             _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            //Init Attributes

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function () {

            if( this.model.id !== undefined ) {
                var attributes = this.model.toJSON();
                attributes.asignacion_especialidad = this.parameters.asignacion_especialidad

                this.$el.html( this.template(attributes) );
            }

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response server
        * @param Object res
        */
        responseServer: function ( model, resp, opts) {
            var _this = this;

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                txt = resp.success ?
                    (resp.message !== undefined ? resp.message : '...')
                    : resp.errors;

            if( _.isObject( resp.errors ) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                txt = listError;
            }
            //complete proccess
            if( resp.success !== undefined ){
                if( resp.success ){
                    new PNotify({
                        title: 'Procesando..',
                        text:  txt,
                        type: 'success',
                        addclass: "stack-custom2"
                    });
                }else{
                   new PNotify({
                        title: 'Error!',
                        text: txt
                    });
                }
            }

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('slow', function (){
                $(this).remove();
            });
        },

        /**
        * Remove element
        */
        onRemove: function (e) {
            e.preventDefault();

            this.model.destroy({
                'processData': true,
                wait: true,
                patch: true,
                data: {
                    '_token': $('meta[name="csrf-token"]').attr('content'),
                    codigo_asignacion_jurado: this.model.get('codigo_asignacion_jurado'),
                    codigo_usuario: this.model.get('codigo_usuario')
                }
            });
        },

        /**
        * Edit element
        */
        onEdit: function (e) {

            e.preventDefault();
            var data = {};
            data.codigo_asignacion_jurado = this.model.get('codigo_asignacion_jurado');
            data.codigo_usuario = this.model.get('codigo_usuario');
            data.lugar_evaluacion = this.$('#lugar_evaluacion_'+this.model.get('codigo_asignacion_jurado')).val();
            data.fecha_evaluacion = this.$('#fecha_evaluacion_'+this.model.get('codigo_asignacion_jurado')).val();
            data.codigo_especialidad = this.$('#codigo_especialidad_'+this.model.get('codigo_asignacion_jurado')).val();

            this.model.save( data, {patch: true, wait:true} );
        }

    });

})(jQuery, this, this.document);


/**
* Class AssignmentJuryListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentJuryListView = Backbone.View.extend({
        tagName: 'table',
        events: {
            //
        },
        parameters: {
            asignacion_especialidad: false
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Initialize attributes
            this.$formData = null;

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

            // custom events listener
            this.listenTo( this.collection, 'store', this.storeOne );

             // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function(){

            var attributes = {},
                _this = this;

            // initialize reference to element
            this.$noResults = this.$('.no-results-filter');

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * Render view comment by model
        * @param Object AssignmentModel Model instance
        */
        addOne: function (AssignmentModel) {
            var view = new app.AssignmentJuryItemView({
                model: AssignmentModel,
                parameters: {
                    asignacion_especialidad: this.parameters.asignacion_especialidad
                }
            });

            this.$el.find('tbody').append( view.render().el );

            this.ready();
        },

        /**
        * Render all view jury of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a assignment jury
        * @param form element
        */
        storeOne: function ( data, $formData ) {
            data || (data = {});

            var _this = this;

            if( $formData.length ) this.$formData = $formData;

            data['codigo_registro_fase_usuario'] = this.parameters['codigo_registro_fase_usuario'];
            this.collection.create(data, {patch:true, wait:true});
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            if( target instanceof Backbone.Collection )
                window.Misc.setSpinner( this.$el.find('table') );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                txt = resp.success ?
                    (resp.message !== undefined ? resp.message : '...')
                    : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                txt = listError;
            }

            //complete proccess
            if( resp.success !== undefined ){
                if( resp.success ){

                    if( this.$formData ){
                        this.clearForm( this.$formData );
                    }
                }
            }

            // remove spinner
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /**
        * clean form
        * @param Object | jQuery $formReset
        */
        clearForm: function ($formReset) {

            $formReset[0].reset();
        }
   });

})(jQuery, this, this.document);






/**
* Class AssignmentListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AssignmentListView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#list-assignment-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'change .select-program': 'onProgram'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$assignmentsSearchTable = this.$('#evaluation-search-table');
            this.$searchordenpEntrepreneurship = this.$('#emprendimiento');
            this.$searchordenpProgram = this.$('#program');
            this.$searchordenpPhase = this.$('#phase');
            this.$searchordenNumber = this.$('#number_register');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.assignmentsSearchTable = this.$assignmentsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evaluacion.asignacion.index') ),
                    data: function( data ) {
                        data.number_register = _this.$searchordenNumber.val();
                        data.emprendimiento = _this.$searchordenpEntrepreneurship.val();
                        data.program = _this.$searchordenpProgram.val();
                        data.phase = _this.$searchordenpPhase.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'nombre_convocatoria', name: 'nombre_convocatoria' },
                    { data: 'nombre_fase', name: 'nombre_fase' },
                    { data: 'codigo_registro', name: 'codigo_registro' },

                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: [4],
                        orderable: false,
                        width: '5%',
                        searchable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull(Route.route('evaluacion.asignacion.show', {asignacion: full.codigo_registro})) + '" title="Ver" class="btn btn-default btn-xs text-center"><i class="fa fa-list-alt"></i></a>';
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.assignmentsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenpEntrepreneurship.val('');
            this.$searchordenpProgram.val('');
            this.$searchordenpPhase.val('');
            this.$searchordenNumber.val('');

            this.assignmentsSearchTable.ajax.reload();
        },

        /**
        * on filter program
        */
        onProgram: function (e) {
            e.preventDefault();
            if($(e.currentTarget).val() != null){
                $.ajax({
                    data:{program: $(e.currentTarget).val() },
                    url: window.Misc.urlFull( Route.route('convocatoria.fase.index')),
                    type: 'get',
                    success: function (data) {
                        $('#phase').html('');
                        $('#phase').append($('<option></option>').text('Seleccione una fase').val(0));
                        //recorremos con el metodo each el objeto
                        $.each(data, function(i) {
                            console.log(i);
                            //Con los parametros que recibimos en nuestro objeto convocatoria creamos las opciones
                            $('#phase').append("<option value=\""+data[i].codigo_fase+"\">"+data[i].nombre_fase+"<\/option>");
                        });
                    }
                });
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class EvaluationDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EvaluationDetailView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#evaluation-detail-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport'
        },
        parameters: {
            dataFilter: {},
            tab: 'general'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            // this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            this.dataFilter = this.parameters.dataFilter;
            this.dataFilter.evaluation = this.model.get('codigo_evaluacion_emprendimiento');

            // Initialize attributes
            this.$evaluationsSearchTable = this.$('#evaluation-list-search-table');
            this.$searchordenpEntrepreneurship = this.$('#emprendimiento');
            this.$searchordenpEmail = this.$('#email');
            this.$searchordenpEvaluated = this.$('#evaluated');
            this.$searchordenNumber = this.$('#number_register');
            this.$searchordenpDateAssignment = this.$('#fecha_asignacion');
            this.$searchordenpDateEvaluation = this.$('#fecha_evaluacion');
            this.$searchordenSortby = this.$('#sortby');
            this.$searchordenScoring = this.$('#scoring');
            this.$searchordenSortby_2 = this.$('#sortby_2');
            this.$searchordenScoring_2 = this.$('#scoring_2');

            this.$formFilters = this.$('#form-assignment-filter');

            // overwrite model id attribute
            if( this.model.changed.codigo_evaluacion_emprendimiento !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_evaluacion_emprendimiento';
                this.model.set( {'codigo_evaluacion_emprendimiento': this.model.get('codigo_evaluacion_emprendimiento')}, {'silent':true} );
                // reference to views
                this.referenceViews();
            }
            // this.clear();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.evaluationsSearchTable = this.$evaluationsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evaluacion.asignacion.index') ),
                    data: function( data ) {
                        data.evaluation = _this.model.get('codigo_evaluacion_emprendimiento');
                        data.emprendimiento = _this.$searchordenpEntrepreneurship.val();
                        data.email = _this.$searchordenpEmail.val();
                        data.evaluated = _this.$searchordenpEvaluated.val();
                        data.number_register = _this.$searchordenNumber.val();
                        data.fecha_asignacion = _this.$searchordenpDateAssignment.val();
                        data.fecha_evaluacion = _this.$searchordenpDateEvaluation.val();
                        data.sortby = _this.$searchordenSortby.val();
                        data.scoring = _this.$searchordenScoring.val();
                        data.sortby_2 = _this.$searchordenSortby_2.val();
                        data.scoring_2 = _this.$searchordenScoring_2.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_usuario_proyecto', name: 'nombre_usuario_proyecto' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'correo_electronico', name: 'correo_electronico' },
                    { data: 'fecha_asignacion_jurado', name: 'fecha_asignacion_jurado' },
                    { data: 'fecha_resultado_evaluacion', name: 'fecha_resultado_evaluacion' },
                    { data: 'puntaje_total_eval_emprendi', name: 'puntaje_total_eval_emprendi' }
                ],
                order: [
                    [ 5, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    },
                    {
                        targets: 2,
                        render: function ( data, type, full, row ) {
                            return data + ' <br>' + full.correo_electronico;
                        }
                    },
                    {
                        targets: 3,
                        visible: false
                    },
                    {
                        targets: [4],
                        width: '10%'
                    },
                    {
                        targets: [5,6],
                        width: '10%'
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.evaluation == true ) {
                        $(row).css( {"color":"#3FC1A5"} );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.evaluationsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenpEntrepreneurship.val('');
            this.$searchordenpEmail.val('');
            this.$searchordenpEvaluated.val('');
            this.$searchordenpDateAssignment.val('');
            this.$searchordenpDateEvaluation.val('');
            this.$searchordenNumber.val('');
            this.$searchordenSortby.val('');
            this.$searchordenScoring.val('');
            this.$searchordenSortby_2.val('');
            this.$searchordenScoring_2.val('');

            this.evaluationsSearchTable.ajax.reload();
        },

        /**
        * on filter export
        */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            data.evaluation = this.model.get('codigo_evaluacion_emprendimiento');
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'evaluacion.exportar', data) ) );
        }
   });

})(jQuery, this, this.document);

/**
* Class EvaluationListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EvaluationListView = Backbone.View.extend({

        el: '#evaluations-content',
        template: _.template( ($('#list-evaluation-tpl').html() || '') ),
        events: {
            // 'click .btn-search': 'search',
            // 'click .btn-clear': 'clear'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$evaluationsSearchTable = this.$('#evaluations-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.evaluationsSearchTable = this.$evaluationsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evaluacion.index') ),
                    data: function( data ) {
                        //
                    }
                },
                columns: [
                    { data: 'nombre_convocatoria', name: 'nombre_convocatoria' },
                    { data: 'nombre_evaluacion_emprendimiento', name: 'nombre_evaluacion_emprendimiento' },
                    { data: 'contador_asignados', name: 'contador_asignados' },
                    { data: 'contador_evaluados', name: 'contador_evaluados' },
                    { data: 'pendientes', name: 'pendientes' },

                ],
                order: [
                    [ 1, 'desc' ], [ 2, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: [0],
                        width: '30%',
                        searchable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="'+ window.Misc.urlFull( Route.route('evaluacion.show', {evaluacion: full.codigo_evaluacion_emprendimiento }) )  +'">' + data + '</a>';

                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();

            this.evaluationsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.evaluationsSearchTable.ajax.reload();
        }
   });

})(jQuery, this, this.document);

/**
* Class EventCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventCreateEditView = Backbone.View.extend({
        el: '#events-content',
        events: {
            'submit #form-event': 'addEvent',
            'click .round-button': 'onAddOrganizer',
            'apply.daterangepicker #fecha_evento': 'onDate'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.organizer = new app.OrganizerModel();

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            // Reference to elements
            this.$formCreate = this.$('#form-event');
            this.$wrapperOrganizers = this.$('#wrapper-render-organizers');

            this.referenceViews();
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            this.eventOrganizerView = new app.EventOrganizerView({
                el: this.$wrapperOrganizers,
                model: this.model,
                collection: this.collection
            });

            this.eventOrganizerView.render();


            if( this.$('#section-channel-content').length > 0 ){
                // Render multiselect channel content
                this.channelContentView = new app.ChannelContentView({
                    el: this.$('#section-channel-content'),
                    parameters:{
                        id_contenido: this.model.get('codigo_evento'),
                        tipo_contenido: window._tp.getModule['calendar']
                    }
                });
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$('#section-content') );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$('#section-content'),
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('evento.edit',{evento: this.model.get('codigo_evento')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /*
         * Add event
        */
        addEvent: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, { wait: true });
        },

        /*
        * New organizer
        */
        onAddOrganizer: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalChannelCategory = new app.FormSampleWindow({
                model: this.organizer,
                parameters: {
                    template: _.template( ($('#form-modal-tpl').html() || '') ),
                    title: 'Agregar organizador'
                }
            });

            this.modalChannelCategory.render();
        },

        onDate: function (e) {
            e.preventDefault();

            var initDate = $(e.target).val();

            $('#fecha_fin_evento').daterangepicker({
                startDate: initDate,
                minDate: initDate,
                singleDatePicker: true,
                locale: {
                    format: 'YYYY-MM-DD'
                }
            });
        }
    });
})(jQuery, this, this.document);

/**
* Class EventListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventListView = Backbone.View.extend({

        el: '#events-content',
        template: _.template( ($('#event-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-event-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            //
        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$eventListSearchTable  = this.$('#event-list-search-table');
            this.$searchNombre          = this.$('#nombre_evento');
            this.$searchState           = this.$('#codigo_estado');
            this.$formFilters           = this.$('#form-event-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.eventListSearchTable = this.$eventListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('evento.index') ),
                    data: function( data ) {
                        data.nombre_evento   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_evento',    name: 'nombre_evento'  },
                    { data: 'fecha_evento',    name: 'fecha_evento'  }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull(Route.route('evento.edit', {evento: full.codigo_evento}) ) + '" title="Ver evento" style="color:#3FC1A5">'+full.nombre_evento+'</a>';
                        }
                    },
                    {
                        targets: 2,
                        width: '10%',
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="'+ window.Misc.urlFull(Route.route('evento.edit', {evento: full.codigo_evento}) ) +'" title="Editar evento" class="btn btn-default btn-xs primary"><i class="glyphicon glyphicon-pencil blue"></i></a>'+
                                '<a title="Inactivar evento" data-id="'+ full.codigo_evento +'" class="btn btn-default btn-xs success"><i class="glyphicon glyphicon-ok green"></i></a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.codigo_estado == window._tp.getState['inactive'] ) {
                        $(row).find('.green').attr( "class", "glyphicon glyphicon-remove red" );
                        $(row).find('.success').attr( "title", "Activar evento" );
                    }if(data.codigo_estado == window._tp.getState['active']){
                        $(row).find('.red').attr( "class", "glyphicon glyphicon-ok green" );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.eventListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchState.val('');
            this.$searchNombre.val('');

            this.eventListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.eventModel = new app.EventModel();
            this.listenToOnce( this.eventModel, 'request', this.loadSpinner );

            var _this = this,
                data = {
                    'codigo_evento': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.eventModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.eventListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class EventOrganizerListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.EventOrganizerListView = Backbone.View.extend({
        tagName: 'li',
        templateThemeCourse: _.template( ($('#item-organizers-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-event-tpl').html() || '') ),
		events: {
            'click .remove-theme': 'onModalConfirm'
		},
		parameters: {
		   //
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'remove', this.remove );
            this.listenTo( this.model, 'sync', this.responseServer);
		},

		// view render
		render : function () {
			var attributes = this.model.toJSON();
			this.$el.html( this.templateThemeCourse(attributes) );

			return this;
		},

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            // init component
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /**
        * remove DOM element
        */
        remove: function () {
            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this;

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.destroy({
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox({
                                            text: resp.message,
                                            type: 'success',
                                            closeTime: 5000
                                        });
                                    }else{
                                        window.Misc.showAlertBox({
                                            text: resp.error,
                                            type: 'alert',
                                            closeTime: 5000
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });
            this.acceptConfirm.render();
        }
	});

})(jQuery, this, this.document);

/**
* Class EventOrganizerView extends of Backbone View
* @author TuProyecto || Desarrolladora : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventOrganizerView = Backbone.View.extend({
        template: _.template( ($('#item-organizers-tpl').html() || '') ),
        events: {
            'submit #form-add-organizers-event' : 'onAddOrganizerToEvent',
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Reference to elements
            this.$wrapperEventOrganizers = this.$('.to_do');

            // Events Listener
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.listenTo( this.collection, 'request', this.loadSpinner );
        },

        /*
        * Render View Element
        */
        render: function() {
            this.$formAddOrganizers = this.$('#form-add-organizers-event');
        },

        /**
		* Render view comment by model
		* @param Object eventOrganizer Model instance
		*/
		addOne: function (eventOrganizer) {

            var view = new app.EventOrganizerListView({
				model: eventOrganizer
			});

			this.$wrapperEventOrganizers.append( view.render().el );
		},

        /**
		* Render all view Course of the collection
		*/
		addAll: function () {
			this.$wrapperEventOrganizers.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
        * add new development activity
        */
        onAddOrganizerToEvent: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson(this.$formAddOrganizers);
                data['codigo_evento'] = this.model.get('codigo_evento');

            if(data.codigo_patrocinador){
                this.collection.create(data, {wait: true, success: function(model, resp, opts){

                    window.Misc.removeSpinner({
                        'wrap': this.$el,
                        'direct': false
                    });

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    _.extend(_this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( _this.configAlert );
                            this.resetFields();
                        }else{
                            this.collection.remove(model);
                            window.Misc.showAlertBox( _this.configAlert );
                        }
                    }
                }.bind(this)});
            }else{
                window.Misc.showAlertBox( {text: 'Debe seleccionar un organizador', type: 'alert'} );
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
            this.$('#codigo_patrocinador').select2('val', '');
		}
   });

})(jQuery, this, this.document);

/**
* Class FormCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormCreateEditView = Backbone.View.extend({
        el: '#form-content',
        formVersionsTpl: _.template( $('#form-versions-tpl').html() || '' ),
        formPaginationTypeTpl: _.template( $('#form-questions-edit-tpl').html() || '' ),
        formPaginationTpl: _.template( $('#form-pagination-tpl').html() || '' ),
        events: {
            'submit #form-survey': 'addSurvey',
            'click .round-button': 'onModal',
            'mouseenter .tp_popover': 'onPopoverShow',
            'mouseleave .tp_popover': 'onPopoverHide',
            'change #tipo_paginacion_encuesta': 'onChangePaginationType',
            'change #codigo_version_encuesta': 'onChangeFormVersion',
            'click .add-group': 'onAddGroup',
            'click .add-question': 'onModalQuestion'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // reference to elements
            this.$contentx = this.$('.content-x');
            this.$formCreate = this.$('#form-survey');
            this.$wrapperImgToCrop = this.$('#wrap-article-uploader-tocrop');
            this.paginationType = this.$('#pagination-type');
            this.formVersionsContent = this.$('#form-versions-content');
            this.$paginationForm = this.$('#pagination-form');

            // Intance new model
            this.formVersionModel = new app.FormVersionModel();

            //Instance new collection
            this.formVersionsList = new app.FormVersionsList();
            this.formQuestionsList = new app.FormQuestionsList();
            this.formQuestionGroup = new app.FormQuestionGroupsList();

            // Events Listener
            this.listenTo( this.formVersionModel, "change", this.referenceViews );
            this.listenTo( this.model, 'change:codigo_encuesta', this.referenceViews );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            //
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            this.ready();

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        referenceElements: function () {
            this.$formQuestions = this.$('#form-questions');
            this.$wrapperPages = this.$('#content-pages');
            this.$wrapperQuestions = this.$('#content-questions');
        },

        /**
        * reference to views
        */
        referenceViews: function (versions) {
            var data = {},
                attributes = {};

            if(this.model.get('versions').length) {
                this.formVersionsList.reset(this.model.get('versions'));
            }

            attributes = this.model.toJSON();
            data.versions = this.formVersionsList.toJSON();

            this.formVersionsContent.html( this.formVersionsTpl(data) );
            this.paginationType.html( this.formPaginationTypeTpl(attributes) );

            // var data = {
            //     version: $('#codigo_version_encuesta').find('option:selected').val(),
            //     codigo_encuesta: this.model.get('codigo_encuesta'),
            // };

            // Init val pagination type
            this.onPaginationType( this.model.get('tipo_paginacion_encuesta') );

            // this.onRenderListEdit( data );

        },

        onChangeFormVersion: function (e) {
            e.preventDefault();

            var optionFormVersion = $(e.target).find('option:selected').val(),
                codigo_encuesta = this.model.get('codigo_encuesta'),
                data = {
                    codigo_encuesta: codigo_encuesta,
                    version: optionFormVersion
                };

            // this.onRenderListEdit( data );
        },

        // onRenderListEdit: function (data) {
        //     var view = '';
        //
        //     if( data.version == this.model.get('codigo_version_encuesta') ){
        //         view = new app.FormQuestionsListEditView({
        //             collection: this.formQuestionsList,
        //             parameters: {
        //                 dataFilter: {
        //                     formulario: data.codigo_encuesta,
        //                     version: data.version
        //                 }
        //             }
        //         });
        //     }else{
        //         view = new app.FormQuestionsListView({
        //             collection: this.formQuestionsList,
        //             parameters: {
        //                 dataFilter: {
        //                     formulario: data.codigo_encuesta,
        //                     version: data.version
        //                 }
        //             }
        //         });
        //     }
        //     view.trigger('getdata', {formulario: data.codigo_encuesta, version: data.version});
        //
        // },

        // Change pagination type
        onChangePaginationType: function (e) {
            e.preventDefault();

            var optionChange = $(e.target).find('option:selected').val();
            this.onPaginationType( optionChange );
        },

        // Get pagination type
        onPaginationType: function (pageType) {
            if(pageType == window._tp.getFormPaginationType['questions']){
                this.$paginationForm.html( this.formPaginationTpl() );
                this.referenceElements();

                _.each(_.sortBy(this.model.get('preguntas'), 'numero_pregunta_encuesta'), function(question, el) {
                    wrapperQuestion = _.findWhere( this.model.get('agrupaciones'), {codigo_grupo_pregunta_encuesta: question.codigo_grupo_pregunta_encuesta} );

                    if(wrapperQuestion){
                        if($('#group-'+wrapperQuestion['codigo_grupo_pregunta_encuesta']).length == 0){
                            this.onViewQuestionGroup(wrapperQuestion);
                        }

                    }else{

                        var view = new app.FormQuestionsListView({
                            el: this.$wrapperPages,
                            collection: this.formQuestionsList,
                            parameters: {
                                data: {
                                    codigo_encuesta: this.model.get('codigo_encuesta'),
                                    codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                                }
                            }
                        });
                        view.render();

                        this.formQuestionsList.add(question);
                    }

                }.bind(this));

                this.onQuestionsGroups();

            }else{
                this.$paginationForm.html('');
                this.$('#paginacion_encuesta').val('');
                this.referenceElements();
                this.onPages();
            }
        },

        // Render questions if it does not have group
        onQuestions: function (collection) {
            // var view = new app.FormQuestionsListView({
            //     el: this.$wrapperQuestions,
            //     collection: this.formQuestionsList,
            //     parameters: {
            //         data: {
            //             codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
            //         }
            //     }
            // });
            // view.render();
            //
            // this.formQuestionsList.reset(collection);
        },

        // Reference to view question group
        onViewQuestionGroup: function (groups) {
            var view = new app.FormGroupView({
                el: this.$wrapperPages,
                model: this.model,
                collection: this.formQuestionGroup,
                parameters: {
                    render: true,
                    data: {
                        questions: this.model.get('preguntas'),
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                    }
                }
            });
            view.render();

            this.formQuestionGroup.add(groups);
        },

        // Get questions group
        onQuestionsGroups: function () {
            var groupsNew = _.difference(this.model.get('agrupaciones'), _.pluck(this.model.get('preguntas'), 'codigo_grupo_pregunta_encuesta') );

            this.onViewQuestionGroup(groupsNew);
        },

        // Get pages and groups from collection
        onPages: function () {
            var pages = _.groupBy(this.model.get('agrupaciones'), function(page){ return page.pagina_grupo_pregunta; }),
                view = new app.FormPageListView({
                    el: this.$wrapperPages,
                    model: this.model,
                    parameters: {
                        pages: pages,
                        data: {
                            codigo_encuesta: this.model.get('codigo_encuesta'),
                            codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                        }
                    }
                });
                view.render();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$contentx );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$contentx,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);
                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('formulario.edit',{formulario: this.model.get('codigo_encuesta')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /*
         * Add survey
        */
        addSurvey: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target )
            this.model.save( data, {wait: true} );
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-survey'),
				imgCrop: this.$('#img-form-tocrop'),
				previewImg: this.$('#form-preview-tocrop'),
				uploaderImg: this.$('#uploader-form-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
					maxWidthImg : 780 * 4,
					maxHeightImg : 520 * 4,
					minWidthImg : 780,
					minHeightImg : 520
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-form')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {
							if( resp.success ){
								_this.model.set('imagen_encuesta', resp.file_path);
                                _this.$('[name="imagen_encuesta"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                messages: window._tp.messages,
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		},

        // Open modal view
        onModal: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalFormVersion = new app.FormWindow({
                model: this.formVersionModel,
                parameters: {
                    template: _.template( ($('#form-modal-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta')
                    },
                    title: 'Agregar versión'
                }
            });

            this.modalFormVersion.render();
        },

        // Show popover
        onPopoverShow: function (e) {
            e.preventDefault();
            var template = $(e.target).attr('data-template'),
                title = $(e.target).attr('data-title'),
                tpl = _.template( ( $(template).html() ) ),
                popOver = $(e.target).popover({
                    html: true,
                    trigger: 'manual',
                    animation: true,
                    title: title,
                    content: tpl,
                    template: '<div class="popover" role="tooltip"><div class="arrow"></div><h3 class="popover-title"></h3><div class="popover-content"></div></div>'
                });

            popOver.popover("show");

            $(".popover").on("mouseleave", function () {
                popOver.popover('hide');
            });
        },

        // Hide popover
        onPopoverHide: function (e) {
            e.preventDefault();
            setTimeout(function () {
                if (!$(".popover:hover").length) {
                    $(e.target).popover("hide");
                }
            }, 100);
        },

        // Open modal view
        onAddGroup: function (e) {
            e.preventDefault();
            e.stopPropagation();

            // Init model
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();

            this.modalFormGroup = new app.FormWindow({
                model: this.formQuestionGroupModel,
                collection: this.formQuestionGroup,
                parameters: {
                    template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                    },
                    title: 'Agregar grupo'
                }
            });

            this.modalFormGroup.render();
        },

        // Render modal for question
        onModalQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            // Intance new model
            this.formQuestionModel = new app.FormQuestionModel();

            this.modalQuestionForm = new app.QuestionFormWindow({
                model: this.formQuestionModel,
                collection: this.formQuestionsList,
                parameters: {
                    template: _.template( ($('#form-options-question-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                    }
                }
            });

            this.modalQuestionForm.render();
        }
    });
})(jQuery, this, this.document);

/**
* Class FormDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormDetailView = Backbone.View.extend({

        el: '#form-content',
        template: _.template( ($('#form-detail-tpl').html() || '') ),
        templateUsersAnswer: _.template( ($('#users-answer-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear'
        },
        parameters: {
            dataFilter: {},
            tab: 'answers'
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            // extends parameters
            if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            this.$('#grid-container').html( this.templateUsersAnswer( this.model.toJSON()) );

            // Initialize attributes
            this.$searchNombre  = this.$('#nombre_usuario');
            this.$formFilters   = this.$('#form-filter-user-answer');
            this.$usersAnswerListSearchTable = this.$('#users-answer-search-table');

            // overwrite model id attribute
            this.renderUsersAnswer();
        },

        /**
         * reference to views
         */
        renderUsersAnswer: function () {

            var _this = this;
            this.usersAnswerListSearchTable = this.$usersAnswerListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('formulario.respuesta.index') ),
                    data: function( data ) {
                        data.survey = _this.model.get('codigo_encuesta');
                        data.nombre_usuario = _this.$searchNombre.val();
                    },
                },
                columns: [
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'fecha_usuario_encuesta',  name: 'fecha_usuario_encuesta' },
                    { data: 'nombre_modulo',  name: 'nombre_modulo' },
                    { data: 'nombre_estado',  name: 'nombre_estado' },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 4,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.usersAnswerListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.usersAnswerListSearchTable.ajax.reload();
        }
    });

})(jQuery, this, this.document);

/**
* Class FormGroupView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormGroupView = Backbone.View.extend({
        el: '.container-group',
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        events: {
            // 'mouseenter .actions-question-container': 'onRenderButtons',
            // 'mouseleave .actions-question-container': 'onRemoveButtons',
            // 'click .add-group': 'onAddGroup'
        },
        parameters: {
            data: {},
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Intance new model
            this.formQuestionModel = new app.FormQuestionModel();

			// Events Listener
            this.listenTo( this.collection, 'add', this.addGroup );
            this.listenTo( this.collection, 'reset', this.addGroups );
            this.listenTo( this.collection, 'request', this.loadSpinner );
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.listenTo( this.collection, 'remove', this.onRemoved );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        render: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            //
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        // Render reference views
        referenceViews: function () {
            //
        },

        // Add one group
        addGroup: function (groupModel) {
            if($('#group-'+groupModel.get('codigo_grupo_pregunta_encuesta')).length == 0){
                var collectionQuestions = _.where(this.parameters.data['questions'], {
                    codigo_grupo_pregunta_encuesta: groupModel.get('codigo_grupo_pregunta_encuesta')
                });

                var view = new app.FormGroupItemView({
                    id: "group-"+ groupModel.get('codigo_grupo_pregunta_encuesta'),
                    model: groupModel,
                    collection: this.collection,
                    parameters: {
                        data: _.extend({}, this.parameters.data, {questionsFilter: collectionQuestions})
                    }
                });
                this.$el.append( view.render().el );

                if( this.$el.parents('#page-'+groupModel.get('pagina_grupo_pregunta')).length == 0 ){
                    this.$('#group-'+groupModel.get('codigo_grupo_pregunta_encuesta')).after('<div class="add-page-question-container text-center">'+ this.templateActions() +'</div>');
                }
            }
        },

        // Add collection group
        addGroups: function () {
            this.$el.html('');
            this.collection.forEach( this.addGroup, this );
        },

        // Render buttons question
        onRenderButtons: function (e) {
            e.preventDefault();
            var base = $(e.target);
            base.html( this.templateActions() );
            this.$('.buttons-for-question').show();
        },

        // Remove buttons question
        onRemoveButtons: function (e) {
            e.preventDefault();
            this.$('.buttons-for-question').hide();
        },

        // Render groups initial
        onRenderGroups: function () {
            var _this = this;

            this.collection = new app.FormQuestionGroupsList();
            _.each(this.parameters.data['groups'], function(model){
                var group = new app.FormQuestionGroupModel(model);
                _this.addGroup(group);
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        // Execute only removed model
        onRemoved: function () {
            this.responseServer();
        }
    });

})(jQuery, this, this.document);

/**
* Class FormGroupItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormGroupItemView = Backbone.View.extend({
        tagName: 'section',
        template: _.template( ( $('#container-group-tpl').html()  || '' ) ),
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        events: {
            'mouseenter .actions-question-container': 'onRenderButtons',
            'mouseleave .actions-question-container': 'onRemoveButtons',
            'click .add-group': 'onAddGroup',
            'click .add-question': 'onModalQuestion',
            'click .edit-group': 'onModalEditGroup',
            'click .remove-group': 'onRemoveGroup'
        },
        parameters: {
            data: {},
            render: false,
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            // Intance new model
            this.formQuestionModel = new app.FormQuestionModel();

            // Instance new collection
            this.formQuestionsList = new app.FormQuestionsList();

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
        },

        render: function () {
            var attributes = this.model.toJSON();

			this.$el.html( this.template(attributes) );

            // reference to elements
            this.$wrapperQuestions = this.$('.container-questions');

            // render reference views
            this.referenceViews();

			return this;
        },

        // reference to views
        referenceViews: function () {
            var view = new app.FormQuestionsListView({
                el: this.$wrapperQuestions,
                model: this.model,
                collection: this.formQuestionsList,
                parameters: {
                    data: _.extend({}, this.parameters.data, {codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta'), page: this.model.get('pagina_grupo_pregunta')})
                }
            });
            view.render();
            view.ready();

            this.formQuestionsList.reset(this.parameters.data['questionsFilter']);
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        // Render buttons question
        onRenderButtons: function (e) {
            e.preventDefault();
            var base = $(e.target);
            base.html( this.templateActions() );
            this.$('.buttons-for-question').show();
        },

        // Remove buttons question
        onRemoveButtons: function (e) {
            e.preventDefault();
            this.$('.buttons-for-question').hide();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        // View modal
        onViewModalGroup: function (model) {

            if (!this.parameters.data['codigo_version_encuesta']) {
                this.parameters.data['codigo_version_encuesta'] = $('#codigo_version_encuesta').find('option:selected').val();
            }

            this.modalFormGroup = new app.FormWindow({
                model: model,
                collection: this.collection,
                parameters: {
                    data: _.extend({}, _.omit(this.parameters.data, 'questions'), { pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta'), codigo_encuesta: this.model.get('codigo_encuesta')}),
                    title: 'Agregar grupo'
                }
            });

            this.modalFormGroup.render();
        },

        // Open modal view
        onAddGroup: function (e) {
            e.preventDefault();
            e.stopPropagation();
            // Init model
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();
            this.onViewModalGroup(this.formQuestionGroupModel);
        },

        // Render modal for edit group
        onModalEditGroup: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.onViewModalGroup(this.model);
        },

        // Render modal for question
        onModalQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            if (!this.parameters.data['codigo_version_encuesta']) {
                this.parameters.data['codigo_version_encuesta'] = $('#codigo_version_encuesta').find('option:selected').val();
            }

            this.modalQuestionForm = new app.QuestionFormWindow({
                model: this.formQuestionModel,
                collection: this.formQuestionsList,
                parameters: {
                    template: _.template( ($('#form-options-question-tpl').html() || '') ),
                    data: _.extend({}, _.omit(this.parameters.data, 'questions'), {codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta'), codigo_encuesta: this.model.get('codigo_encuesta')})
                }
            });

            this.modalQuestionForm.render();
        },

        // remove group
        onRemoveGroup: function (e) {
            e.preventDefault();

            var _this = this,
                group = $(e.currentTarget).attr('data-value'),
                questions = _.pluck(this.parameters.data['questions'], 'codigo_grupo_pregunta_encuesta');

            if( questions.length == 0 && !_.contains( questions, group ) ){

                this.model.destroy({success: function (model, resp){
                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    }
                    confCrop =  _.extend({}, _this.configAlert, config);

                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            window.Misc.showAlertBox( confCrop );

                            _this.$el.next().remove();
                            _this.$el.remove();
                            _this.collection.set();
                        }else{
                            window.Misc.showAlertBox( confCrop );
                        }
                    }
                }});
            }else{
                var config = {
                    'text': 'No se puede eliminar el grupo porque contiene una o más preguntas',
                    'type': 'alert'
                }
                confCrop =  _.extend({}, this.configAlert, config);

                window.Misc.showAlertBox( confCrop );
            }
        }
    });

})(jQuery, this, this.document);

/**
* Class FormListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormListView = Backbone.View.extend({

        el: '#form-content',
        templateConfirm: _.template( ($('#confirm-form-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            // Initialize attributes
            this.$formFilters   = this.$('#form-filter');
            this.$searchState   = this.$('#codigo_estado');
            this.$searchNombre  = this.$('#nombre_encuesta');
            this.$formListSearchTable   = this.$('#form-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.formListSearchTable = this.$formListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('formulario.index') ),
                    data: function( data ) {
                        data.nombre_encuesta  = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_encuesta', name: 'nombre_encuesta' },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            var ucFirst = full.nombre_encuesta.charAt(0).toUpperCase() + full.nombre_encuesta.slice(1);

                            return '<a href="' + window.Misc.urlFull(Route.route('formulario.show', {formulario: full.codigo_encuesta}) ) + '" title="Ver formulario" style="color:#3FC1A5">'+full.nombre_encuesta+'</a>';
                        }
                    },
                    {
                        targets: 1,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.formListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchState.val('');
            this.$searchNombre.val('');

            this.formListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.formModel = new app.FormModel();
            this.listenToOnce( this.formModel, 'request', this.loadSpinner );

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                form_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'id': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        form_name: form_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.formModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.formListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class FormPageListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormPageListView = Backbone.View.extend({
        el: '#content-pages',
        tagName: 'section',
        templateContentPages: _.template( ( $('#content-pages-tpl').html()  || '' ) ),
        templateBtnContentPages: _.template( ( $('#container-btn-pages-tpl').html()  || '' ) ),
        events: {
            'click .add-page': 'onAddPage',
            'click .add-question': 'onModalQuestion'
        },
        parameters: {
            data: {},
            pages: [],
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            // Intance new model
            this.PageModel = Backbone.Model.extend({ idAttribute: 'pagina_grupo_pregunta' }),
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();
            this.formQuestionModel = new app.FormQuestionModel();

            // Instance new collection
            this.formQuestionsList = new app.FormQuestionsList();
            this.collection = new (Backbone.Collection.extend({
            	model: this.PageModel
            }));

			// Events Listener
            this.listenTo( this.collection, 'reset', this.addPages );
			this.listenTo( this.collection, 'add', this.addPage );
            this.listenTo( this.collection, 'request', this.loadSpinner );
			this.listenTo( this.collection, 'sync', this.responseServer);

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        render: function () {
			this.$el.html( this.templateContentPages() );
            this.$('.add-page-question-container').html( this.templateBtnContentPages() );

            // reference to elements
            this.$wrapperPage = this.$('.container-pages');

            this.referenceViews();
            this.setData();

            return this;
        },

        // Render reference views
        referenceViews: function () {
            //
        },

        // Add one to one pages
        onAddPage: function () {
            var page = 0,
                listPage = 0,
                last = _.last(this.collection.pluck('pagina_grupo_pregunta'));

            if(!_.isUndefined(last)){
                listPage = last;
            }

            page = parseInt(listPage) + 1;
            this.collection.add({ pagina_grupo_pregunta: page });
        },

        // Init data
        setData: function () {
            _.each(this.parameters.pages, function(groups, page) {
                var model = new this.PageModel(_.extend({ agrupaciones: _.sortBy(groups, 'codigo_grupo_pregunta_encuesta') }, {
                    pagina_grupo_pregunta: page
                }));
                this.collection.add(model);
            }.bind(this));
        },

        // Travel data for create view of pages
        addPage: function (pageModel) {
            var view = new app.FormPageItemView({
                model: pageModel,
                id: 'page-'+pageModel.get('pagina_grupo_pregunta'),
                className: 'page',
                collection: this.collection,
                parameters: {
                    data: _.extend({}, this.parameters.data, {
                        questions: this.model.get('preguntas'),
                        codigo_encuesta: this.model.get('codigo_encuesta')
                    })
                }
            });

            this.$wrapperPage.append( view.render().el );
        },

        // Add one to one pages
        addPages: function () {
            this.$wrapperPage.html('');
            this.collection.forEach( this.addPage, this );
        },

        // Add new question
        onModalQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalQuestionForm = new app.QuestionFormWindow({
                model: this.formQuestionModel,
                collection: this.formQuestionsList,
                parameters: {
                    template: _.template( ($('#form-options-question-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        codigo_version_encuesta: $('#codigo_version_encuesta').find('option:selected').val()
                    }
                }
            });

            this.modalQuestionForm.render();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        }
    });

})(jQuery, this, this.document);

/**
* Class FormPageItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormPageItemView = Backbone.View.extend({
        tagName: 'section',
        template: _.template( ($('#container-pages-tpl').html() || '') ),
        templateActions: _.template( ($('#actions-question-tpl').html() || '') ),
        templateBtnContentPages: _.template( ( $('#container-btn-pages-tpl').html()  || '' ) ),
        events: {
            'click .remove-page': 'onRemovePage',
            'click .add-group': 'onAddGroup'
        },
        parameters: {
            data: {},
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            // Init collection
            this.formQuestionGroup = new app.FormQuestionGroupsList();

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
        },

        render: function () {
            var attributes = {};
			attributes['page'] = this.model.get('pagina_grupo_pregunta');

			this.$el.html( this.template(attributes) );
            this.$('.add-actions-container').html( this.templateActions() );
            this.$('.add-page-question-container').html( this.templateBtnContentPages() );

            // reference to elements
            this.$wrapperGroups = this.$('.container-group');
            this.renderGroupList();

			return this;
        },

        // Init view Group list
        renderGroupList: function () {
            var view = new app.FormGroupView({
                el: this.$wrapperGroups,
                model: this.model,
                collection: this.formQuestionGroup,
                parameters: {
                    data: this.parameters.data
                }
			});
            view.render();
            this.formQuestionGroup.reset(this.model.get('agrupaciones'));
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        // Remove page
        onRemovePage: function (e) {
            e.preventDefault();

            var page = $(e.currentTarget).attr('data-value'),
                groups = _.pluck(this.model.get('agrupaciones'), 'pagina_grupo_pregunta');

            if( groups.length == 0 && !_.contains( groups, page ) ){
                this.$el.remove();
                this.collection.remove(this.model, {silent: true});
            }else{
                var config = {
                    'text': 'No se puede eliminar la página porque contiene uno o más grupos',
                    'type': 'alert'
                }
                confCrop =  _.extend({}, this.configAlert, config);

                window.Misc.showAlertBox( confCrop );
            }
        },

        // Open modal view
        onAddGroup: function (e) {
            e.preventDefault();
            e.stopPropagation();

            // Init model
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();

            this.listenToOnce( this.formQuestionGroupModel, 'change:pagina_grupo_pregunta', function (model) {
                this.formQuestionGroup.add(model);
            });

            this.modalFormGroup = new app.FormWindow({
                model: this.formQuestionGroupModel,
                collection: this.formQuestionGroup,
                parameters: {
                    template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                    data: _.extend({}, this.parameters.data, { pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta')}),
                    title: 'Agregar grupo'
                }
            });

            this.modalFormGroup.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class FormQuestionsItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormQuestionsItemView = Backbone.View.extend({
        templateOpenQuestion: _.template( ($('#form-open-question-tpl').html() || '') ),
        templateSingleQuestion: _.template( ($('#form-single-answer-tpl').html() || '') ),
        templateMultipleQuestion: _.template( ($('#form-multiple-answer-tpl').html() || '') ),
        templateUploadQuestion: _.template( ($('#form-upload-question-tpl').html() || '') ),
        templateMatrizQuestion: _.template( ($('#form-matriz-question-tpl').html() || '') ),
        templateActions: _.template( ( $('#actions-sub-question-tpl').html()  || '' ) ),
        events: {
            'mouseenter .question-block-left': 'onRenderButtons',
            'mouseleave .question-block-left': 'onRemoveButtons',
            'click .add-question': 'onModalQuestion',
            'click .add-subquestion': 'onModalQuestion',
            'click .edit-question': 'onModalQuestionEdit'
        },
        parameters: {
            data: {},
            review: false,
            renderTemplate: 'templateOpenQuestion'
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            if(this.model instanceof Backbone.Model){
                this.model = this.model;
            }else {
                this.model = new app.FormQuestionModel(this.model);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON(),
                renderQuestion = '',
                tipo_pregunta_encuesta = '';

            if(this.parameters.data['tipo_pregunta_encuesta']){
                tipo_pregunta_encuesta = this.parameters.data['tipo_pregunta_encuesta'];
            }else{
                tipo_pregunta_encuesta = attributes.tipo_pregunta_encuesta;
            }

            switch( parseInt(tipo_pregunta_encuesta) ) {
                case window._tp.typeQuestionSurvey['open']: renderQuestion = 'templateOpenQuestion'; break;
                case window._tp.typeQuestionSurvey['single']: renderQuestion = 'templateSingleQuestion'; break;
                case window._tp.typeQuestionSurvey['multiple']: renderQuestion = 'templateMultipleQuestion'; break;
                case window._tp.typeQuestionSurvey['upload']: renderQuestion = 'templateUploadQuestion'; break;
                case window._tp.typeQuestionSurvey['matriz']: renderQuestion = 'templateMatrizQuestion'; break;
                default: renderQuestion = 'templateOpenQuestion'; break;
            }

            attributes.review = this.parameters.review;
            this.$el.html( this[renderQuestion](attributes) );

            // reference to elements
            this.$wrapperQuestion = this.$('.container-questions');
            this.ready();

            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        // Render buttons question
        onRenderButtons: function (e) {
            e.preventDefault();
            var base = $(e.target).find('.actions-question');
            base.html( this.templateActions({codigo_pregunta_encuesta: this.model.get('codigo_pregunta_encuesta')}) );
            this.$('.buttons-for-sub-question').show();
        },

        // Remove buttons question
        onRemoveButtons: function (e) {
            e.preventDefault();
            this.$('.buttons-for-sub-question').hide();
        },

        onViewModal: function (model, squestion) {

            this.modalQuestionForm = new app.QuestionFormWindow({
                model: model,
                collection: this.collection,
                parameters: {
                    data: _.extend({}, _.omit(this.parameters.data, 'questionsFilter'), {squestion: squestion})
                }
            });
            this.modalQuestionForm.render();
        },

        onModalQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var squestion = this.$(e.currentTarget).attr('data-squestion');

            this.questionFormModel = new app.FormQuestionModel();

            this.onViewModal(this.questionFormModel, squestion);
        },

        // Render modal for question
        onModalQuestionEdit: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.onViewModal(this.model);
        }
    });

})(jQuery, this, this.document);

/**
* Class FormQuestionsItemEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormQuestionsItemEditView = Backbone.View.extend({
        className: 'item-question-form panel-item',
        templateOpenQuestion: _.template( ($('#form-open-question-tpl').html() || '') ),
        templateSingleQuestion: _.template( ($('#form-single-answer-tpl').html() || '') ),
        templateMultipleQuestion: _.template( ($('#form-multiple-answer-tpl').html() || '') ),
        templateUploadQuestion: _.template( ($('#form-upload-question-tpl').html() || '') ),
        templateMatrizQuestion: _.template( ($('#form-matriz-question-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            codigo_encuesta: '',
            renderTemplate: 'templateOpenQuestion',
            review: false,
            params: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            attributes.review = this.parameters.review;

            this.$el.html( this[this.parameters['renderTemplate']](attributes) );

            return this;
        },
    });

})(jQuery, this, this.document);

/**
* Class FormQuestionsListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormQuestionsListView = Backbone.View.extend({
        tagName: 'section',
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        // templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        // events: {
        //     'click .add-question': 'onModalQuestion'
        // },
        parameters: {
            data:{},
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Instance new collection
            this.formQuestionsList = new app.FormQuestionsList();

            // reference to elements
            this.$wrapperQuestion = this.$('.container-questions');

            // Events Listeners
			this.listenTo( this.collection, 'add', this.addQuestion );
			this.listenTo( this.collection, 'reset', this.addQuestions );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
        },

        render: function () {
            //
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        addQuestion: function (question) {
            if(question instanceof Backbone.Model){
                tipo_pregunta_encuesta = question.get('tipo_pregunta_encuesta');
                id = 'question-'+question.get('numero_pregunta_encuesta');
                numero_pregunta = question.get('numero_pregunta_encuesta');
                codigo_pregunta = question.get('codigo_pregunta_encuesta');
                opciones = question.get('opciones');
            }else{
                tipo_pregunta_encuesta = question['tipo_pregunta_encuesta'];
                id = 'subquestion-'+question['codigo_pregunta_encuesta'];
                codigo_pregunta = question['codigo_pregunta_encuesta'];
                opciones = question['opciones'];
            }

            var view = new app.FormQuestionsItemView({
                model: question,
                tagName: 'section',
                id: id,
                className: 'tile-stats',
                collection: this.collection,
                parameters: {
                    data: _.extend({}, this.parameters.data, {opciones: opciones}),
                    tipo_pregunta_encuesta: tipo_pregunta_encuesta,
                }
            });
            this.$el.append( view.render().el );

            if( this.$el.parents('#group-'+this.parameters.data['codigo_grupo_pregunta_encuesta']).length == 0 ){
                this.$('#question-'+numero_pregunta).after('<div class="add-page-question-container text-center">'+ this.templateActions() +'</div>');
            }

            var subquestions = _.unique( _.filter(this.parameters.data['questions'], function(model){
                return model.pregunta_padre == codigo_pregunta;
            }.bind(this)), 'codigo_pregunta_encuesta' );
console.log('subquestions: ', subquestions);
            subquestions.forEach( this.addQuestion, this );

            view.ready();
        },

        addQuestions: function () {
            var collection = this.collection.filter(function(model){ return model.get('pregunta_padre') == null });

            this.$el.html('');
            collection.forEach( this.addQuestion, this );
        },

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {
			window.Misc.setSpinner( this.$el );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {
			window.Misc.removeSpinner({
				'wrap': this.$el,
				'direct': false
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class FormQuestionsListEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormQuestionsListEditView = Backbone.View.extend({
        el: '#form-content',
        // templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$wrapperQuestion = this.$('.container-question');

            // Events Listeners
			this.listenTo( this.collection, 'change', this.render );
			this.listenTo( this.collection, 'add', this.addQuestion );
			this.listenTo( this.collection, 'reset', this.addQuestions );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
        },

        render: function () {
            //
        },
        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        addQuestion: function (question) {
            var renderQuestion = '';

            switch( question.get('tipo_pregunta_encuesta') ) {
                case window._tp.typeQuestionSurvey['open']: renderQuestion = 'templateOpenQuestion'; break;
                case window._tp.typeQuestionSurvey['single']: renderQuestion = 'templateSingleQuestion'; break;
                case window._tp.typeQuestionSurvey['multiple']: renderQuestion = 'templateMultipleQuestion'; break;
                case window._tp.typeQuestionSurvey['upload']: renderQuestion = 'templateUploadQuestion'; break;
                case window._tp.typeQuestionSurvey['matriz']: renderQuestion = 'templateMatrizQuestion'; break;
                default: renderQuestion = 'templateOpenQuestion'; break;
            }
console.log('model: ', this.model.get('codigo_grupo_pregunta_encuesta'));
            if(question.get('codigo_grupo_pregunta_encuesta') == this.model.get('codigo_grupo_pregunta_encuesta')){
                var view = new app.FormQuestionsItemView({
                    model: question,
                    className: 'tile-stats',
                    parameters: {
                        data: {
                            version: this.parameters.data['version'],
                            codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta')
                        },
                        renderTemplate: renderQuestion,
                    }
                });

                this.$wrapperQuestion.append( view.render().el );

                if( (this.collection.indexOf(question) + 1) >= this.collection.length ) {
                    this.ready();
                }
            }
        },

        addQuestions: function () {
            this.$wrapperQuestion.html('');
            this.collection.forEach( this.addQuestion, this );
        },

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {
			window.Misc.setSpinner( this.$wrapperQuestion );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {
			window.Misc.removeSpinner({
				'wrap': this.$wrapperQuestion,
				'direct': false
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class OptionsQuestionsListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.OptionsQuestionsListView = Backbone.View.extend({
        tagName: 'tr',
        templateOption: _.template( ( $('#field-option-tpl').html()  || '' ) ),
        events: {
            'click .btn-inactive': 'onDelete'
        },
        parameters: {
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listeners
			this.listenTo( this.model, 'change', this.render );
        },

        render: function () {
            var attributes = this.model.toJSON();
			this.$el.html( this.templateOption(attributes) );

			return this;
        },

        // Inactive option question
        onDelete: function (e) {
            e.preventDefault();

            var _this = this;

            if(!this.model.get('codigo_encuesta')){
                this.model.destroy({wait: true, silent: true,
                    success: function (model, resp) {
                        // complete proccess
                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                        : resp.errors;

                        if( _.isObject( resp.errors ) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop =  $.extend({}, _this.configAlert, config);

                        //complete proccess
                        if( resp.success !== undefined ){
                            if( resp.success ){
                                _this.$el.closest('tr').remove();
                                window.Misc.showAlertBox( confCrop );
                            }else{
                                window.Misc.showAlertBox( confCrop );
                            }
                        }
                    }
                });
            }else{
                $(e.target).closest('tr').remove();

                var config = {
                    'text': 'La opción ha sido removida correctamente!!',
                    'type': 'success'
                }
                confCrop =  $.extend({}, _this.configAlert, config);
                window.Misc.showAlertBox( confCrop );
            }
        }
    });

})(jQuery, this, this.document);

/**
* Class ForumCategoriesItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ForumCategoriesItemView = Backbone.View.extend({
        tagName: 'tr',
        template: _.template( ($('#list-assignment-category-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-forum-category-tpl').html() || '') ),
        events: {
            'click .edit': 'onEdit',
            'click .danger': 'onDelete'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events listeners
            this.listenTo(this.model, 'change', this.render);
            this.listenTo(this.model, 'destroy', this.remove);
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo(this.model, 'sync', this.responseServer);
        },

        /**
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            return this;
        },

        /**
        * remove DOM element
        */
        remove: function () {

            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( target instanceof Backbone.Model ){
                window.Misc.setSpinner( this.$el );
            }
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /**
        * Edit item and send a request to the server
        */
        onEdit: function (e) {
            e.preventDefault();

            var editFormWindow = new app.FormSampleWindow({
                model: this.model,
                parameters: {
                    edit: true,
                    template: _.template( ($('#create-edit-forum-category-tpl').html() || '') ),
                    title: 'Editar categoría'
                }
            });
            editFormWindow.render();
        },

        /**
        * Delete item and send a request to the server
        */
        onDelete: function (e) {
            e.preventDefault();

            var action = $(e.currentTarget).attr('data-action'),
                category_name = $(e.currentTarget).attr('data-name');

            var deleteConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm( {
                        action : action,
                        category_name: category_name
                    } ),
                    titleConfirm: 'Eliminar categoría',
                    callBack: function (respState, resp, dataFilter) {

                        if( respState ) {
                            window.Misc.showAlertBox({
                                text: resp.message !== undefined ? resp.message : '...',
                                type: 'success'
                            });
                        }
                    }
                }
            });
            deleteConfirm.render();
        }
    });

})(jQuery, this, this.document)

/**
* Class ForumCategoriesListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ForumCategoriesListView = Backbone.View.extend({
        el: '#forum-category-content',
        tagName: 'table',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            'click .btn-create': 'onCreate',
            'click .btn-add': 'onAddCategory',
            'click .cancel-action': 'onModalDestroy'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Initialize attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;

            // initialize reference to elements
            this.$formFilter    = this.$('#forum-category');
            this.$wrapPagination    = this.$('.wrap-pagination-category');
            this.$blockFiltersMenu  = this.$('#forum-category-filter-content');
            this.$wrapperAssignmentCategory = this.$('#wrapper-assignment-category');

			// set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': this.$formFilter,
						'data': _.extend(_this.parameters.dataFilter, _this.parameters.data)
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // set block filter
            this.$blockFiltersMenu.each(function(index, el) {
                var blockFilterMenu = new app.FilterData({
                    el: el,
                    collection: _this.collection,
                    parameters: {
                        'nameForm': _this.$formFilter,
                        'callBackFilter': function (newDataFilter) {
                            _this.getData(_.extend( _.pick(newDataFilter, 'forum_category_name') ), true);
                        },
                        'dataFilter': _.extend( _this.parameters.dataFilter )
                    }
                });
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

             // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

            this.on('getdata', this.getData);
        },

        /**
        * get reset data
        *
        */
        getData: function  (dataFilter, replace) {
            dataFilter || (dataFilter = {});
            replace || (replace = false);

            // if data replaced to override dataFilter
            if(replace) {
                _.extend(this.parameters.dataFilter, _.omit(this.parameters.dataFilter, function (value, key, object) {
                    if( !_.findKey(dataFilter, key) ) {
                        delete object[key];
                    }
                    return !_.findKey(dataFilter, key);
                }), dataFilter);
            }else{
                _.extend(this.parameters.dataFilter, dataFilter);
            }

            var passedPage = parseInt(this.parameters.dataFilter.page),
                firstPage = this.collection.state.firstPage,
                pageSize = this.collection.state.pageSize;

            // Calculate passed page from query params
            passedPage = !_.isNaN(passedPage) ? (firstPage && passedPage) || passedPage - 1 : firstPage;

            this.collection.getPage(passedPage, {
                reset: true,
                data: _.clone(this.parameters.dataFilter)
            });
        },

        /**
        * fires libraries js
        */
        ready: function () {

            // reload plugins
        },

        /**
        * Render view comment by model
        * @param Object forumCategory Model instance
        */
        addOne: function (forumCategory, collection, opts) {
            var view = new app.ForumCategoriesItemView({
                model: forumCategory
            });

            this.$el.find('tbody').append( view.render().el );
            this.ready();
        },

        /**
        * Render all view jury of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Create item and send a request to the server
        */
        onCreate: function (e) {
            e.preventDefault();
            e.stopPropagation();

            // Init model
            this.forumCategory = new app.ForumCategoryModel();

            this.listenToOnce( this.forumCategory, 'change:codigo_categoria_foro', function (model) {
                this.collection.add(model);
            });

            var createFormWindow = new app.FormSampleWindow({
                    model: this.forumCategory,
                    parameters: {
                        template: _.template( ($('#create-edit-forum-category-tpl').html() || '') ),
                        title: 'Crear categoría'
                    }
                });

            createFormWindow.render();
        },

        // Add categories
        onAddCategory: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson(this.$formFilter),
				newData = _.pick(data, 'codigo_categoria_foro');

            _.extend(newData, {edit: false});

            if(!_.isUndefined(newData.codigo_categoria_foro)){
                this.$('#codigo_categoria_foro').select2('val', '');
                var model = this.collection.find(function (model) {
                    return model.get('codigo_categoria_foro') == newData.codigo_categoria_foro;
                });

                if(_.isUndefined(model)){
                    this.collection.create(newData, {wait:true,
                        success: function (model, resp) {
                            // complete proccess
                            window.Misc.removeSpinner({
                                'wrap': _this.$el,
                                'direct': false
                            });

                            // response success or error
                            var type = resp.success ? 'success' : 'alert',
                                text = resp.success ?
                                    (resp.message !== undefined ? resp.message : '...')
                                    : resp.errors;

                            if( _.isObject( resp.errors ) ){

                                var listError = '<ul>';

                                $.each(resp.errors, function(field, item) {
                                    listError += '<li>'+ item[0] +'</li>';
                                });
                                listError += '</ul>';

                                text = listError;
                            }

                            var config = {
                                'text': text,
                                'type': type
                            }
                            confCrop =  $.extend({}, _this.configAlert, config);

                            //complete proccess
                            if( resp.success !== undefined ){
                                if( resp.success ){
                                    window.Misc.showAlertBox( confCrop );
                                }else{
                                    window.Misc.showAlertBox( confCrop );
                                }
                            }
                        }

                    });
                }else{
                    var conf = {
                        'text': 'La categoría ya se encuentra asignada, verifique',
                        'type': 'alert'
                    };
                    _.extend(this.configAlert, conf);
                    window.Misc.showAlertBox(this.configAlert);
                }

            }else{
                var conf = {
                    'text': 'Debe seleccionar una categoría',
                    'type': 'alert'
                };
                _.extend(this.configAlert, conf);
                window.Misc.showAlertBox(this.configAlert);
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( target instanceof Backbone.Collection ){
                window.Misc.setSpinner( this.$wrapperAssignmentCategory );
            }
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            // remove spinner
            window.Misc.removeSpinner({
                'wrap': this.$wrapperAssignmentCategory,
                'direct': false
            });

            // set result count
			this.resultCount(this.collection.state);
        },

        /**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {
            var fromResult = 0,
                toResult = 0;

			if( !(this.collection instanceof Backbone.PageableCollection) ){
                return;
            }

            if(this.collection.state.totalPages){
                fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1;
            }

			toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count-category').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		}
   });

})(jQuery, this, this.document);

/**
* Class AgreementView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AgreementView = Backbone.View.extend({

        el: '#marketplaces-content',
        template: _.template( ($('#marketplace-agreement-tpl').html() || '') ),
        templateShow: _.template( ($('#marketplace-agreement-show-tpl').html() || '') ),
        events: {
            'apply.daterangepicker #fecha_inicial_actividad_acuerdo': 'onDate'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.discussionList = new app.DiscussionSaleAgreementList();

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change:codigo_estado', this.render );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {
            // render
            this.$el.html( this.template({ }) );

            // references
            this.$wrapperDiscussion = this.$('#wrapper-sale-agreement-discussion');
            this.$wrapperAgreement = this.$('#wrapper-render-agreement');

            // instance to discussion
            this.discussionListView = new app.DiscussionListView({
                el: this.$wrapperDiscussion,
                collection: this.discussionList,
                parameters: {
                    formDiscussion: '#form-discussion-sale-greement',
                    dataFilter: {
                        'codigo_acuerdo_compra' : this.model.get('codigo_acuerdo_compra')
                    }
                }
            });

            // reference to views
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            if(!this.model.get('assignment') || this.model.get('codigo_estado') == window._tp.getState['confirmed'] || this.model.get('codigo_estado') == window._tp.getState['active'] || this.model.get('codigo_estado') == window._tp.getState['progress'] || this.model.get('codigo_estado') == window._tp.getState['finalized']) {
                var attributes = this.model.toJSON();
                attributes.dataFilter = this.parameters['dataFilter'];

                this.$wrapperAgreement.html( this.templateShow(attributes) );
            }else{
                // undelegate events
                if ( this.agreementEditView instanceof Backbone.View ){
                    this.agreementEditView.stopListening();
                    this.agreementEditView.undelegateEvents();
                }

                this.agreementEditView = new app.EditSaleAgreementView({
                    model: this.model
                });

                this.agreementEditView.render();
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        onDate: function (e) {
            e.preventDefault();

            var initDate = $(e.target).val();

            $('#fecha_final_actividad_acuerdo').daterangepicker({
                startDate: initDate,
                minDate: initDate,
                singleDatePicker: true,
                locale: {
                    format: 'YYYY-MM-DD'
                }
            });
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceAssignmentDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceAssignmentDetailView = Backbone.View.extend({
        el: '#marketplace-assignment-content',
        events: {
            'submit #form-assignment-marketplace-member': 'onAddAssignment',
            'focusout #email': 'onValidateEmail'
        },
        parameters: {
            codigo_registro_fase: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.emailOld = '';
            this.assignmentList = new app.MarketplaceAssignmentList();
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 15000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            // Initialize attributes
            this.$wrapperAssignments = this.$('#wrapper-assignment-members');
            this.$formAssignment = this.$('#form-assignment-marketplace-member');
            this.$fldEmail = this.$('#email');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            // instance of member assignment view
            this.assignmentListView = new app.MarketplaceAssignmentListView({
                el: this.$wrapperAssignments,
                collection: this.assignmentList,
                parameters: {
                    codigo_registro_fase: this.parameters['codigo_registro_fase']
                }
            });
            this.assignmentListView.render();
            this.assignmentList.fetch({ data: {'codigo_registro_fase': this.parameters['codigo_registro_fase']}, reset:true });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        /**
        * add member to the assignment marketplace
        */
        onAddAssignment: function (e) {
            e.preventDefault();

            // evaluate the form using generic validaing
            if( !validator.checkAll($(e.target)) )
                return false;

            // validate email exits
            $.when( this.onValidateEmail() ).done(function (resp) {

                var data = window.Misc.formToJson(e.target);
                data['codigo_usuario'] = resp.codigo_usuario;

                if(resp.success) this.assignmentList.trigger('store', data, $(e.target));
            }.bind(this));
        },

        /**
        * validate email
        */
        onValidateEmail: function (e) {

            var _this = this,
                $elField = e !== undefined ? $(e.currentTarget) : this.$('#email'),
                email = $elField.val(),
                sendData = {
                    'email': email
                };

            return this.validateEmail(sendData, function (respState, respAlert, resp) {

                window.Misc.removeSpinner({
                    'wrap': _this.$formAssignment,
                    'direct': true
                });

                if( !respState ){
                    validator.mark($elField, 'El email ingresado no se encuentra registrado');
                }else{
                    validator.unmark($elField);
                }

                this.emailOld = email;
            });
        },

        /**
        * validate E-mail of the team project
        * @param sendData Object, email
        * @param callback Function
        * @return Array | [Boolean, Object]
        */
        validateEmail: function (sendData, callback) {

            var _this = this,
                respReturn = true,
                configAlert = this.configAlert,
                _data = {
                    'email': ''
                };

            if( _.isObject(sendData) )
                _.extend(_data, sendData);

            if( window.Misc.isEmail(_data['email']) ) {

                window.Misc.setSpinner(_this.$formAssignment);
                return $.get(document.url + Route.route('usuario.valid.email'), _data, function (resp) {

                    if( resp.success !== undefined ) {

                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                   (resp.message !== undefined ? resp.message : '')
                                   : resp.errors;

                        if( _.isObject(resp.errors) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                 listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var conf = {
                            'text': text,
                            'type': type
                        };
                        _.extend(configAlert, conf);

                        if (!resp.success) {

                            respReturn = false;
                        }
                    }

                    if( typeof callback == 'function' ){
                        callback.call(null, respReturn, configAlert, resp);
                    }
                });
            }
        },

        /*
        * clean fields View Element
        */
        cleanfields: function(){

            this.$('#email').val('');
            this.$('#codigo_usuario').val('');
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceAssignmentListView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceAssignmentListView = Backbone.View.extend({
        tagName: 'table',
        events: {
            //
        },
        parameters: {
            codigo_registro_fase: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Initialize attributes
            this.$formData = null;
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

            // custom events listener
            this.listenTo( this.collection, 'store', this.storeOne );

             // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function(){

            // initialize reference to element
            this.$noResults = this.$('.no-results-filter');

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            // reload plugins
        },

        /**
        * Render view comment by model
        * @param Object assignmentModel Model instance
        */
        addOne: function (assignmentModel, collection, opts) {
            if( _.isUndefined(assignmentModel.id) )
                return;

            var view = new app.MarketplaceAssignmentMemberView({
                model: assignmentModel
            });

            this.$el.find('tbody').append( view.render().el );
            this.ready();
        },

        /**
        * Render all view jury of the collection
        */
        addAll: function () {
            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * stores a assignment jury
        * @param form element
        */
        storeOne: function ( data, $formData ) {
            data || (data = {});

            var _this = this;

            data['codigo_registro_fase_usuario'] = this.parameters['codigo_registro_fase'];

            if( $formData.length ) this.$formData = $formData;

            this.collection.create(data, {patch:true, wait:true});
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            if( target instanceof Backbone.Collection )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            // remove spinner
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){

                    window.Misc.showAlertBox(this.configAlert);

                    if( this.$formData ){
                        this.clearForm( this.$formData );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /**
        * clean form
        * @param Object | jQuery $formReset
        */
        clearForm: function ($formReset) {

            $formReset[0].reset();
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceAssignmentMemberView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceAssignmentMemberView = Backbone.View.extend({
        tagName: 'tr',
        template: _.template( ($('#marketplace-assignment-member-tpl').html() || '') ),
        events: {
            'click .remove-member': 'onRemove'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters);

            // initialize attributes

            // Events listeners
            this.listenTo(this.model, 'destroy', this.remove);
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo(this.model, 'sync', this.responseServer);
        },

        /**
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            // references to elements

            return this;
        },

        /**
        * remove DOM element
        */
        remove: function () {

            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( target instanceof Backbone.Model )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        },

        /**
        * remove item and send a request to the server
        */
        onRemove: function (e) {
            e.preventDefault();

            var deleteConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: _.template( ($('#msg-confirm-remove-member-tpl').html() || '') ),
                    titleConfirm: '¡Quitar integrante!',
                    callBack: function (respState, resp, dataFilter) {

                        if( respState ) {
                            window.Misc.showAlertBox({
                                text: resp.message !== undefined ? resp.message : '...',
                                type: 'success'
                            });
                        }
                    }
                }
            });
            deleteConfirm.render();
        }
    });

})(jQuery, this, this.document)

/**
* Class MarketplaceAssignmentListView extends of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceAssignmentsView = Backbone.View.extend({
        el: '#marketplace-assignment-content',
        // template: _.template(),
        events: {
            'submit #form-assignments-members-filter': 'onFilter',
            'click .btn-clear-filter': 'onClearFilter'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters);

            // Initialize attributes
        },

        /*
        * Render View Element
        */
        render: function () {
            // references to elements
            this.$assignmentsTable = this.$('#assignments-marketplace-table');
            this.$formFilter = this.$('#form-assignments-members-filter');

            // get references to views
            this.referenceViews();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            var _this = this;

            this.gridAssignments = this.$assignmentsTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.usuario.index') ),
                    data: function( data ) {
                        data.program = window._tp.getProgram['invitation_entrepreneurs'];
                        data.phase = window._tp.getPhases['three_challenge'];
                        data.number_register = _this.$formFilter.find('#number_register').val();
                        data.emprendimiento = _this.$formFilter.find('#emprendimiento').val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_entidad', name: 'nombre_entidad' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    },
                    {
                        targets: 3,
                        width: '10%',
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="'+ window.Misc.urlFull(Route.route('marketplace.asignaciones.show', {asignacione: full.codigo_registro_fase})) +'" title="Asignar integrantes" class="btn btn-default btn-xs" data-turn="false"><i class="fa fa-file-text-o"></i></a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });
        },

        onFilter: function(e) {
            e.preventDefault();

            this.gridAssignments.ajax.reload();
        },

        onClearFilter: function(e) {
            e.preventDefault();

            // reset inputs
            this.$formFilter.find(':input').not(':button, :submit, :reset, :hidden, :checkbox, :radio').val('');
            this.$formFilter[0].reset();

            this.gridAssignments.ajax.reload();
        }
    });

})(jQuery, this, this.document);

/**
* Class AgreementView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceEvaluationView = Backbone.View.extend({

        el: '#marketplaces-evaluation-content',
        template: _.template( ($('#marketplace-evaluation-tpl').html() || '') ),
        templateButtons: _.template( ($('#button-action-deliverables-tpl').html() || '') ),
        events: {
            'submit #form-create-eval-purchase': 'onStore',
            'click .btn-approve': 'onApprove',
            'click .btn-refused': 'onRefused'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // Init Attribute
            this.$wrapperForm = this.$('#wrapper-form-evaluation');
            this.$wrapperAction = this.$('#wrapper-action-deliverables');
            this.deliverablesModel = new app.PurchaseModel();
            this.deliverablesModel.set({'codigo_compra': this.model.get('codigo_compra')}, {'silent': true});
            this.deliverablesModel.fetch();

            // Events Listener
            this.listenTo( this.model, 'change:itemsevaluacion', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.deliverablesModel, 'change:codigo_estado', this.deliverablesButtons );
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = this.model.toJSON();

            this.$wrapperForm.html( this.template(attributes) );
            this.deliverablesButtons();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$wrapperForm );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            window.Misc.removeSpinner({
                'wrap': this.$wrapperForm,
                'direct': true
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                txt = resp.success ?
                    (resp.message !== undefined ? resp.message : '...')
                    : resp.errors;

            if( _.isObject( resp.errors ) ){
                var listError = '<ul>';
                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';
                txt = listError;
            }

            //complete proccess
            if( !_.isUndefined(resp.success) ){
                if( resp.success ){
                    new PNotify({
                        title: 'La evaluación ha sido modificada exitosamente!!!',
                        text:  txt,
                        type: 'success',
                        addclass: "stack-custom2"
                    });
                }else{
                   new PNotify({
                        title: 'Error',
                        text: txt
                    });
                }
            }
        },

        /**
        * onStore
        */
        onStore: function (e) {
            e.preventDefault();
            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true} );
        },

        /**
        *   Reject deliverables
        */
        onRefused: function (e) {
            e.preventDefault();

            this.deliverablesModal = new app.DeliverablesWindow({
                model: this.deliverablesModel,
                parameters: {
                    data:{
                        codigo_compra: this.model.get('codigo_compra'),
                        refused_deliverables: true
                    }
                }
            });

            this.deliverablesModal.render();
        },

        /**
        *   Approve deliverables
        */
        onApprove: function (e) {
            e.preventDefault();

            this.deliverablesModal = new app.DeliverablesWindow({
                model: this.deliverablesModel,
                parameters: {
                    data:{
                        codigo_compra: this.model.get('codigo_compra'),
                        approve_deliverables: true
                    }
                }
            });

            this.deliverablesModal.render();
        },

        /*
        * Render buttons deliverables
        */
        deliverablesButtons: function () {
            if(this.deliverablesModel.get('codigo_estado')){
                this.$wrapperAction.html( this.templateButtons( {codigo_estado: this.deliverablesModel.get('codigo_estado'), state_agreement: this.deliverablesModel.get('state_agreement')} ) );
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceListView = Backbone.View.extend({
        el: '#marketplaces-content',
        template: _.template( ($('#marketplace-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#active-confirm-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-clear': 'clear',
            'click .btn-search': 'search',
            'click .btn-back': 'onModalConfirm',
            'click .btn-active': 'onModalConfirm',
            'click .btn-approve': 'onModalConfirm',
            'click .btn-inactive': 'onModalConfirm',
            'click .data-export': 'onFilterExport'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            this.productModel = new app.ProductModel();

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$searchordenpState = this.$('#codigo_estado');
            this.$searchordenpCategory = this.$('#category');
            this.$formFilters = this.$('#form-product-filter');
            this.$searchordenpSubcategory = this.$('#subcategory');
            this.$searchordenpNameProduct = this.$('#name_product');
            this.$productsSearchTable = this.$('#products-search-table');
            this.$filterProvider = this.$('#seg_codigo_usuario');
            this.$filterCity = this.$('#codigo_ciudad');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.productsSearchTable = this.$productsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('marketplace.index') ),
                    data: function( data ) {
                        data.codigo_estado  = _this.$searchordenpState.val();
                        data.category       = _this.$searchordenpCategory.val();
                        data.subcategory    = _this.$searchordenpSubcategory.val();
                        data.name_product   = _this.$searchordenpNameProduct.val();
                        data.codigo_ciudad  = _this.$filterCity.val();
                        data.seg_codigo_usuario = _this.$filterProvider.val();
                    }
                },
                columns: [
                    { data: 'nombre_producto', name: 'nombre_producto' },
                    { data: 'entity_name', name: 'entity_name' },
                    { data: 'nombre_cat_padre_producto', name: 'nombre_cat_padre_producto' },
                    { data: 'nombre_categoria_producto', name: 'nombre_categoria_producto' },
                    { data: 'nombre_clase_producto', name: 'nombre_clase_producto' },
                    { data: 'precio_producto', name: 'precio_producto' }

                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            if( full.codigo_estado == window._tp.getState['review'] ) {
                                return '<a href="' + window.Misc.urlFull( Route.route('marketplace.show', {marketplace: full.url_producto})) + '" title="Ver producto" style="color:#F88B26">'+full.nombre_producto+'</a>';
                            }else if(full.codigo_estado == window._tp.getState['inactive']){
                                return '<a href="' + window.Misc.urlFull( Route.route('marketplace.show', {marketplace: full.url_producto})) + '" title="Ver producto" style="color:#C9302C">'+full.nombre_producto+'</a>';
                            }else{
                                return '<a href="' + window.Misc.urlFull( Route.route('marketplace.show', {marketplace: full.url_producto})) + '" title="Ver producto">'+full.nombre_producto+'</a>';
                            }
                        }
                    },
                    {
                        targets: 1,
                        render: function (data, type, full, row) {
                            var data = data.toLowerCase();
                            return data.charAt(0).toUpperCase() + data.slice(1) + ' <br> '+ full.entity_email.toLowerCase();
                        }
                    },
                    {
                        targets: 4,
                        className: 'text-capitalize',
                        render: function (data, type, full, row) {
                            return data.toLowerCase();
                        }
                    },
                    {
                        targets: 5,
                        className: 'text-right',
                    },
                    {
                        targets: 6,
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.codigo_estado == window._tp.getState['review'] ) {
                        $(row).css( {"color":"#F88B26"} );
                    }

                    if(data.codigo_estado == window._tp.getState['inactive']){
                        $(row).css( {"color":"#C9302C"} );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.productsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenpState.val('');
            this.$searchordenpCategory.val('');
            this.$searchordenpSubcategory.val('');
            this.$searchordenpNameProduct.val('');
            this.$filterCity.select2('val', '');
            this.$filterProvider.select2('val', '');

            this.productsSearchTable.ajax.reload();
        },

        /**
        * confirm turn
        */
        onModalConfirm: function (e) {
            e.preventDefault();

            var _this = this,
                target = $(e.currentTarget),
                action = target.data('action'),
                data = {
                    action: action,
                    change_state: true,
                    codigo_producto: target.data('id')
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.productModel,
                parameters: {
                    template: this.templateConfirm( {
                        product: target.data('name'),
                        action: action
                    } ),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.productModel.save( data, {patch: true, wait:true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                _.extend(_this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( _.extend({title:'Estado...'}, _this.configAlert) );
                                        _this.productsSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( _.extend({title:'Error!'}, _this.configAlert) );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },

        /**
        * on filter export
        */
        onFilterExport: function (e) {

            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'marketplace.exportar', data) ) );
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceTransactionListView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceTransactionListView = Backbone.View.extend({

        el: '#marketplaces-content',
        template: _.template( ($('#transactions-list-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-transactions-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$productsSearchTable = this.$('#transactions-search-table');
            this.$searchordenpCategory = this.$('#category');
            this.$searchordenpNameProduct = this.$('#name_product');
            this.$searchordenpState = this.$('#state');
            this.$searchordenpStatePurchase = this.$('#state_purchase');
            this.$searchordenNumber = this.$('#number_register');
            this.$searchordenCity = this.$('#codigo_ciudad');
            this.$searchordenSeller = this.$('#seg_codigo_usuario');

            this.$formFilters = this.$('#form-transactions-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.productsSearchTable = this.$productsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('marketplace.transacciones.index') ),
                    data: function( data ) {
                        data.state = _this.$searchordenpState.val();
                        data.codigo_ciudad = _this.$searchordenCity.val();
                        data.category = _this.$searchordenpCategory.val();
                        data.number_register = _this.$searchordenNumber.val();
                        data.name_product = _this.$searchordenpNameProduct.val();
                        data.seg_codigo_usuario = _this.$searchordenSeller.val();
                        data.state_purchase = _this.$searchordenpStatePurchase.val();
                        data.datatables = true;
                    }
                },
                columns: [
                    { data: 'codigo_compra', name: 'codigo_compra' },
                    { data: 'nombre_comprador', name: 'nombre_comprador' },
                    { data: 'nombre_vendedor', name: 'nombre_vendedor' },
                    { data: 'nombre_producto', name: 'nombre_producto' },
                    { data: 'state_purchase_name', name: 'state_purchase_name' },
                    { data: 'state_agreement_name', name: 'state_agreement_name', 'defaultContent': '' },
                    { data: 'codigo_acuerdo_compra', name: 'codigo_acuerdo_compra' },

                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: [1],
                        className: 'text-capitalize',
                        render: function (data, type, full, row) {
                            return data.toLowerCase() + ' <br> ' + full.buyer_entity_name;
                        }
                    },
                    {
                        targets: [2],
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return data.toLowerCase() + ' <br>' + full.entity_name.toLowerCase();
                        }
                    },
                    {
                        targets: [3],
                        render: function ( data, type, full, row ) {
                            return data + ' <br>' + full.nombre_categoria_producto;
                        }
                    },
                    {
                        targets: [4],
                        className: 'text-capitalize',
                        render: function (data, type, full, row) {
                            return data.toLowerCase();
                        }
                    },
                    {
                        targets: [5],
                        className: 'text-capitalize',
                        render: function (data, type, full, row) {
                            if(!_.isNull(data)){
                                return data.toLowerCase();
                            }
                        }
                    },
                    {
                        targets: [6],
                        orderable: false,
                        width: '63px',
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            if(full.codigo_acuerdo_compra !== null){
                                return _this.templateButtonsAction( {full: full} );
                            }else{
                                return '';
                            }
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.state_agreement == window._tp.getStateAgreement['confirm'] || data.state_agreement == window._tp.getStateAgreement['correction'] ) {
                        $(row).css( {"color":"#C9302C"} );
                    }
                    if(data.state_purchase == window._tp.getState['finalized'] && data.state_agreement == window._tp.getStateAgreement['finalized']){
                        $(row).css( {"color":"#3FC1A5"} );
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.productsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenpState.val('');
            this.$searchordenNumber.val('');
            this.$searchordenpCategory.val('');
            this.$searchordenpNameProduct.val('');
            this.$searchordenpStatePurchase.val('');
            this.$searchordenCity.select2('val', '');
            this.$searchordenSeller.select2('val', '');

            this.productsSearchTable.ajax.reload();
        },

        /**
        * on filter export
        */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'marketplace.transacciones.exportar', data) ) );
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceVoucherDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceVoucherDetailView = Backbone.View.extend({
        el: '#marketplace-voucher-content',
        template: _.template( ($('#marketplace-voucher-tpl').html() || '') ),
        events: {
        },
        parameters: {
            codigo_compra: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.voucherList = new app.PurchasesList();
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 15000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {

            // Initialize attributes
            this.$wrapperVouchers = this.$('#wrapper-voucher-detail');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            // instance of voucher view
            this.voucherListView = new app.MarketplaceVoucherListView({
                el: this.$wrapperVouchers,
                collection: this.voucherList,
                parameters: {
                    codigo_compra: this.parameters['codigo_compra']
                }
            });
            this.voucherListView.render();
            this.voucherList.fetch({data: {voucher : this.parameters['codigo_detalle_voucher']},reset:true});
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceAssignmentListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceVoucherListView = Backbone.View.extend({
        tagName: 'table',
        events: {
        },
        parameters: {
            codigo_compra: null
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // Extend options parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Initialize attributes
            this.$formData = null;
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );

            // custom events listener
            this.listenTo( this.collection, 'store', this.storeOne );

             // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function(){

            // initialize reference to element
            this.$noResults = this.$('.no-results-filter');

            return this;
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            // reload plugins
        },

        /**
        * Render view comment by model
        * @param Object assignmentModel Model instance
        */
        addOne: function (voucherModel, collection, opts) {

            var view = new app.MarketplaceVoucherPurchaseView({
                model: voucherModel
            });

            this.$el.find('tbody').append( view.render().el );
            this.ready();
        },

        /**
        * Render all view jury of the collection
        */
        addAll: function () {
            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },


        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            this.$noResults.css('display', 'none');

            if( target instanceof Backbone.Collection )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            // remove spinner
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){

                    window.Misc.showAlertBox(this.configAlert);

                    if( this.$formData ){
                        this.clearForm( this.$formData );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class MarketplaceAssignmentMemberView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceVoucherPurchaseView = Backbone.View.extend({
        tagName: 'tr',
        template: _.template( ($('#marketplace-voucher-purchase-tpl').html() || '') ),
        events: {
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters);

            // initialize attributes

            // Events listeners
            this.listenTo(this.model, 'destroy', this.remove);
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo(this.model, 'sync', this.responseServer);
        },

        /**
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            // references to elements

            return this;
        },

        /**
        * remove DOM element
        */
        remove: function () {

            this.$el.fadeOut('fast', function() {
                this.$el.remove();
            }.bind(this));
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( target instanceof Backbone.Model )
                window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$el,
                direct: false
            });
        }
    });

})(jQuery, this, this.document)

/**
* Class MarketplaceAssignmentListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceVouchersView = Backbone.View.extend({
        el: '#marketplace-voucher-content',
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = _.extend({}, this.parameters, opts.parameters);
        },

        /*
        * Render View Element
        */
        render: function () {
            // references to elements
            this.$vouchersTable = this.$('#vouchers-marketplace-table');

            this.getUserMail = this.$('#correo_electronico');
            this.getEmprendimiento = this.$('#emprendimiento');

            // get references to views
            this.referenceViews();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            var _this = this;

            this.gridVouchers = this.$vouchersTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('marketplace.vouchers.index') ),
                    data: function( data ) {
                        data.correo_electronico = _this.getUserMail.val();
                        data.emprendimiento     = _this.getEmprendimiento.val();
                    }
                },
                columns: [
                    { data: 'codigo_detalle_voucher',   name: 'codigo_detalle_voucher' },
                    { data: 'nombre_usuario',           name: 'nombre_usuario' },
                    { data: 'correo_electronico',       name: 'correo_electronico' },
                    { data: 'nombre_emprendimiento',    name: 'nombre_emprendimiento' },
                    { data: 'valor_detalle_voucher',    name: 'valor_detalle_voucher' },
                    { data: 'saldo_detalle_voucher',    name: 'saldo_detalle_voucher' },
                    { data: 'estado',                   name: 'estado' },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%',
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull( Route.route('marketplace.vouchers.show', {voucher: full.codigo_detalle_voucher }) )  + '" title="Ver compra">'+full.codigo_detalle_voucher+'</a>';
                        }
                    },
                    {
                        targets: 4,
                        render: function ( data, type, full, row ) {
                            return window.copCurrencyF.to(parseFloat(full.valor_detalle_voucher));
                        }
                    },
                    {
                        targets: 5,
                        render: function ( data, type, full, row ) {
                            return window.copCurrencyF.to(parseFloat(full.saldo_detalle_voucher));
                        }
                    },
                    {
                        // targets: 3,
                        width: '10%',
                        orderable: false,
                        render: function ( data, type, full, row ) {
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });
        },

        search: function(e) {
            e.preventDefault();

            this.gridVouchers.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.getUserMail.val('');
            this.getEmprendimiento.val('');
            this.gridVouchers.ajax.reload();
        }

    });

})(jQuery, this, this.document);

/**
* Class MentorDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MentorDetailView = Backbone.View.extend({
        el: '#mentor-content',
        events: {
            //
        },
        parameters: {
            codigo_asesoria: null
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.discussionList = new app.DiscussionMentoringList();
        },

        /*
         * Render View Element
         */
        render: function() {
            // references
            this.$wrapperDiscussion = this.$('#wrapper-sale-agreement-discussion');

            // instance to discussion
            this.discussionListView = new app.DiscussionListView({
                el: this.$wrapperDiscussion,
                collection: this.discussionList,
                parameters: {
                    readonly: true,
                    dataFilter: {
                        'codigo_asesoria' : this.parameters.codigo_asesoria
                    }
                }
            });
        }
    });

})(jQuery, this, this.document);

/**
* Class MentorListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MentorListView = Backbone.View.extend({

        el: '#mentor-content',
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            //
        },

        /*
         * Render View Element
         */
        render: function() {

            // Initialize attributes
            this.$mentorListSearchTable = this.$('#mentor-list-search-table');
            this.$searchMentorType  = this.$('#codigo_tipo_asesoria');
            this.$searchMentor  = this.$('#correo_electronico_mentor_filter_data');
            this.$filterMentor  = this.$('#nombre_mentor_filter_data');
            this.$searchEntrepreneur  = this.$('#correo_electronico_emprendedor_filter_data');
            this.$filterEntrepreneur  = this.$('#nombre_emprendedor_filter_data');
            this.$searchState   = this.$('#codigo_estado');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.mentorListSearchTable = this.$mentorListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('mentoria.index') ),
                    data: function( data ) {
                        data.codigo_tipo_asesoria = _this.$searchMentorType.val();
                        data.correo_electronico_mentor = _this.$searchMentor.val();
                        data.correo_electronico_emprendedor = _this.$searchEntrepreneur.val();
                        data.codigo_estado = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'descripcion_asesoria', name: 'descripcion_asesoria' },
                    { data: 'nombre_mentor',        name: 'nombre_mentor' },
                    { data: 'nombre_emprendedor',   name: 'nombre_emprendedor' },
                    { data: 'fecha_asesoria',       name: 'fecha_asesoria' },
                    { data: 'nombre_estado',        name: 'nombre_estado' },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            var ucFirst = full.descripcion_asesoria.charAt(0).toUpperCase() + full.descripcion_asesoria.slice(1);
                            return '<a href="' + window.Misc.urlFull(Route.route('mentoria.show', {mentorium: full.codigo_asesoria}) ) + '" title="Ver mentoría" style="color:#3FC1A5">'+ucFirst+'</a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if( data.codigo_estado == window._tp.getState['active'] ){
                        if ( data.dias >= 3 && data.dias < 5 && data.contador_discusiones_asesoria == 0 ) {
                            $(row).css( {"color":"#E5A61E"} );
                        }

                        if( data.dias >= 6 && data.contador_discusiones_asesoria == 0 ){
                            $(row).css( {"color":"#C9302C"} );
                        }
                    }
                }
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.mentorListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchMentorType.val('');
            this.$searchMentor.val('');
            this.$filterMentor.val('');
            this.$searchState.val('');
            this.$searchEntrepreneur.val('');
            this.$filterEntrepreneur.val('');

            this.mentorListSearchTable.ajax.reload();
        }
    });

})(jQuery, this, this.document);

/**
* Class MentorsListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MentorsListView = Backbone.View.extend({

        el: '#advisory-content',
        template: _.template( ($('#advisory-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-advisory-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            this.advisoryModel = new app.AdvisoryModel();

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$advisoryListSearchTable   = this.$('#advisory-list-search-table');
            this.$searchNombre              = this.$('#nombre_usuario');
            this.$searchNickname            = this.$('#nickname_usuario');
            this.$searchEmail               = this.$('#correo_electronico');
            this.$searchCity                = this.$('#codigo_ciudad');
            this.$searchState               = this.$('#codigo_estado');
            this.$formFilters               = this.$('#form-user-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.advisoryListSearchTable = this.$advisoryListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('mentoria.mentores.index', {role: window._tp.getRole['mentor']}) ),
                    data: function( data ) {
                        data.nombre_usuario     = _this.$searchNombre.val();
                        data.nickname_usuario   = _this.$searchNickname.val();
                        data.correo_electronico = _this.$searchEmail.val();
                        data.nombre_ciudad      = _this.$searchCity.val();
                        data.codigo_estado      = _this.$searchState.val();
                    }
                },
                columns: [
                    { data: 'nombre_usuario',       name: 'nombre_usuario'      },
                    { data: 'nickname_usuario',     name: 'nickname_usuario'    },
                    { data: 'correo_electronico',   name: 'correo_electronico'  },
                    { data: 'ciudad',               name: 'ciudad'              },
                    { data: 'promedio_evaluacion_mentor',   name: 'promedio_evaluacion_mentor'              },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull( Route.route('mentoria.mentores.show', {mentore: full.codigo_usuario})) + '" title="Ver mentor" style="color:#3FC1A5">' + full.nombre_usuario + '</a>';
                        }
                    },
                    {
                        targets: 4,
                        className: 'text-center',
                    },
                    {
                        targets: 5,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if ( data.codigo_estado == window._tp.getState['review'] ) {
                        $(row).css( {"color":"#C9302C"} );
                    }
                }
            });
        },

        search: function(e) {
            e.preventDefault();
            this.advisoryListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchState.val('')
            this.$searchEmail.val('');
            this.$searchNombre.val('');
            this.$searchNickname.val('');
            this.$searchCity.select2('val', '');

            this.advisoryListSearchTable.ajax.reload();
        },

        /**
         * on filter export
         */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'usuario.exportar', data) ) );
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            this.listenToOnce( this.advisoryModel, 'request', this.loadSpinner );

            var _this = this,
                target = $(e.currentTarget),
                data = {
                    'role': window._tp.getRole['mentor'],
                    'codigo_usuario': target.data('id'),
                    'codigo_estado': target.data('state'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm( {
                        advisory: target.data('name'),
                        action: target.data('action')
                    } ),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.advisoryModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.advisoryListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }

    });

})(jQuery, this, this.document);

/**
* Class BaseMenuView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function  ($, window, document, undefined) {

    app.BaseMenuView = Backbone.View.extend({

        el: '#menu-content',
        template: _.template( ($('#menu-list-tpl').html() || '') ),
        events: {
        },

        /**
        * Constructor Method
        */
        initialize: function ( ) {
            // Init Attributes
            this.menuList = new app.MenuList();
            this.menuSitemapList = new app.MenuList();
        },

        /*
        * Render View Element
        */
        render: function () {

            // Initialize Attributes
            var attributes = {};
            this.$el.html( this.template(attributes) );

          // reference to views
            this.referenceViews();
        }, 

        /**
        * reference to views
        */
        referenceViews: function () {

            if( this.menuPlatformListView instanceof Backbone.View ) {
                this.menuPlatformListView.stopListening();
                this.menuPlatformListView.undelegateEvents();
            } 

            // Intance and get Data of Menu Platform list view
            this.menuPlatformListView = new app.MenuPlatformListView( {
                collection: this.menuList,
                parameters: {
                    dataFilter: {} 
               }
            } );
            this.menuPlatformListView.render();
            this.menuPlatformListView.trigger('getdata');
            this.menuList.fetch( {data: {'type': 2}, reset:true} );


            // if( this.menuSitemapListView instanceof Backbone.View ) {
            //     this.menuSitemapListView.stopListening();
            //     this.menuSitemapListView.undelegateEvents();
            // } 

            // // Intance and get Data of Menu Platform list view
            // this.menuSitemapListView = new app.MenuSitemapListView( {
            //     collection: this.menuSitemapList,
            //     parameters: {
            //         dataFilter: {} 
            //    }
            // } );
            // this.menuSitemapListView.render();
            // this.menuSitemapListView.trigger('getdata');
            // this.menuSitemapList.fetch({data: {'type': 3}, reset:true});
        }

    });

})(jQuery, this, this.document);

/**
* Class MenuHideView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MenuHideView = Backbone.View.extend({

        el: '#menu-content',
        template: _.template( ($('#menu-confirm-hide-tpl').html() || '') ),
        parameters: {
            'titleConfirm': 'Eliminar Menu'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render');   
            // Init Attributes
        },

        /*
        * Render View Element
        */
        render: function() {
            _this = this;
            var attributes = {};
            this.$el.find('.content-modal').html( this.template(attributes) );

            // Change modal title
            this.$el.find('.inner-title-modal').html( this.parameters['titleConfirm'] );
            this.$el.modal('show');
            // delegate events
            $(this.el).off();
            this.delegateEvents({
                'click .confirm-action': 'onConfirm'
            });
     
                (new PNotify({
                    title: 'Eliminar Menu',
                    text: this.template(attributes),
                    icon: 'glyphicon glyphicon-question-sign',
                    hide: false,
                    confirm: {
                        confirm: true,
                        // buttons:[{
                        //     text: "Confirmar", 
                        //     addClass: "confirm-action", 
                        //     // promptTrigger: true, 
                        //     click: function(){ 
                        //         this.onConfirm()
                        //     }
                        // },{
                        //    text: "Cancelar",
                        //    // addClass: "", 
                        //    click: function(notice){ 
                        //    notice.remove(); 
                        //    // notice.removeAll();
                        //    // notice.get().trigger("pnotify.cancel", notice); 
                        //     }
                        // }]
                        buttons:[{
                            text: "Ok", 
                            addClass: "", 
                            promptTrigger: true, 
                            click: function(notice){ 
                                alert('coso');
                                // this.onConfirm();
                                notice.remove(); 
                                // notice.get().trigger("pnotify.confirm", [notice, value]); 
                            }
                            },{
                                text: "Cancel", 
                                addClass: "", 
                                click: function(notice){ 
                                notice.remove(); 
                                notice.get().trigger("pnotify.cancel", notice); }
                        }]
                    },
                    buttons: {
                        closer: false,
                        sticker: false
                    },
                    history: {
                        history: false
                    },
                    addclass: 'stack-modal',
                    stack: {'dir1': 'down', 'dir2': 'right', 'modal': false}
                })).get().on('pnotify.confirm', function() {
                    //
                }).on('pnotify.cancel', function() {
                     notice.pnotify_remove();
                });


            return this;
        },

        /**
        * Menu cancel hide
        */
        onCancel: function (e) {
            e.preventDefault();
            // console.log( 'cancel' );
            // this.$el.modal('hide');
        },

        /**
        * Menu confirm hide
        */
        onConfirm: function (e) {
            e.preventDefault();
            this.$el.modal('hide');
            this.model.destroy({
                processData: true,
                wait: true,
                data: {
                    '_token': $('meta[name="csrf-token"]').attr('content') 
                }
            });
        }
   });

})(jQuery, this, this.document);
/**
* Class MenuPlatformItemView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

 	app.MenuPlatformItemView = Backbone.View.extend({
        template: _.template( ($('#menu-item-list-tpl').html() || '') ),
        events: {
            'click .menu-post-hide': 'onHide'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            //Init Attributes
            this.confirmHide = new app.MenuHideView({ model:this.model });

            // Events Listener
            this.listenTo( this.model, "change", this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            // this.listenTo( this.model, 'destroy', this.remove );
            this.listenTo( this.model, 'sync', this.responseServer );
        },


        /*
        * Render View Element
        */
        render: function(){

            //Init Attributes
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            window.Misc.setSpinner( this.$el );
        },

        /*
        * Remove View Element
        */
        remove: function(){

            var _this = this;
            this.$el.fadeOut('normal', function (){
                _this.$el.remove();
            });
        },

        /**
        * hides item menu
        */
        onHide: function (e) {
            e.preventDefault();  
            this.confirmHide.render();
        },

        /**
        * response of the server
        */
        responseServer: function (target, resp, opts) {

            // response success or error
            var text = !resp.success ? resp.errors: '',
                type = resp.success ? 'success' : 'alert';

            if( _.isObject(resp.errors) ){

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var config = {
                'text': text,
                'type': type
            };
            _.extend( this.configAlert, config );

            //complete proccess
            this.$el.find('#spinner-load-posts').remove();
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
            if( resp.success !== undefined ){
                if( resp.success ){
                    this.remove();
                }else if(!resp.success){
                    new PNotify({
                        title: "ADVERTENCIA",
                        type: "info",
                        text: this.configAlert.text,
                        addclass: 'dark',
                        styling: 'bootstrap3',
                        hide: true,
                        mobile: {
                            swipe_dismiss: false
                        }
                    });
                }
            }
        }
    });

})(jQuery, this, this.document);

/**
* Class MenuPlatformListView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MenuPlatformListView = Backbone.View.extend({

        el: '#menu-content',
        attributes: {
           // 
        },
        events: {

        },

        /**
        * Constructor Method
        */
        initialize : function(){
            // Init Attributes

            
            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );
            this.listenTo( this.collection, 'all', this.render );
        },

        /*
        * Render View Element
        */
        render: function(){
            
            // Init Attributes
            this.$menuplatform = this.$('#menu-list-platform');
            this.$spinnerPosts = $('<div>').attr('id','spinner-load-posts');

            return this;
        },

        /**
        * Render view menu platform model
        * @param Object menuModel Model instance
        */
        addOne: function (menuModel) {
            var view = new app.MenuPlatformItemView({
                model: menuModel, 
                attributes: {}
            });

            this.$menuplatform.append( view.render().el );
        },

        /**
        * Render all view category of the collection
        */
        addAll: function () {
            this.$menuplatform.html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$spinnerPosts );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        }

   });

})(jQuery, this, this.document);

/**
* Class MenuSitemapItemView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

 	app.MenuSitemapItemView = Backbone.View.extend({

        tagName: 'dd',
        className: 'accordion-navigation-theme',
        template: _.template( ($('#menu-item-sitemap-list-tpl').html() || '') ),

        /*
        * Render View Element
        */
        render: function(){

            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            //Init Attributes
            return this;
        }

    });

})(jQuery, this, this.document);

/**
* Class MenuSitemapListView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MenuSitemapListView = Backbone.View.extend({

        el: '#menu-content',
        attributes: {
           // 
        },
        events: {

        },

        /**
        * Constructor Method
        */
        initialize : function(){
            // Init Attributes

            // Events Listener
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );
            this.listenTo( this.collection, 'all', this.render );

        },

        /*
        * Render View Element
        */
        render: function(){
            // Init Attributes
            this.$menusitemap = this.$('#menu-list-sitemap');

            return this;
        },

        /**
        * Render view menu platform model
        * @param Object menuModel Model instance
        */
        addOne: function (menuModel) {
            var view = new app.MenuSitemapItemView({
                model: menuModel,
                attributes: {}
            });

            this.$menusitemap.append( view.render().el );
        },

        /**
        * Render all view category of the collection
        */
        addAll: function () {
            this.$menusitemap.html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        }

   });

})(jQuery, this, this.document);

/**
* Class OutputChannelsItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.OutputChannelsItemView = Backbone.View.extend({
        tagName: 'li',
        template: _.template( ($('#list-channels-notifications-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            //
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

            return this;
        }
    });

})(jQuery, this, this.document);

/**
* Class OutputCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.OutputCreateEditView = Backbone.View.extend({
        el: '#output-content',
        templateCalendar: _.template( ($('#module-resource-calendar-tpl').html() || '') ),
        templateBlog: _.template( ($('#module-resource-blog-tpl').html() || '') ),
        templateCourse: _.template( ($('#module-resource-course-tpl').html() || '') ),
        templateProgram: _.template( ($('#module-resource-program-tpl').html() || '') ),
        events: {
            'submit #form-output-notifications': 'addNotification',
            'change #codigo_modulo': 'onDataModule',
            'change #codigo_recurso_modulo': 'onResourceModule',
            'ifChanged #notification_general': 'onNotificationGeneral',
            'ifChanged .notification_channels': 'onNotificationchannels'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            // initialize reference to elements
            this.$sectionContent = this.$('#content-list-channels');
            this.$postsWrap = this.$('#list-channels-notifications');
            this.$noResults = this.$('#content-list-channels > .no-results-filter');

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // initialize model
            this.model = new app.NotificationOutputModel();

            // initialize collection
            this.channelsContentList = new app.ChannelsContentList();

            // Events Listeners
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
			this.listenTo( this.channelsContentList, 'add', this.addOne );
			this.listenTo( this.channelsContentList, 'reset', this.addAll );
			this.listenTo( this.channelsContentList, 'change', this.addAll );
			this.listenTo( this.channelsContentList, 'request', this.loadSpinner);
			this.listenTo( this.channelsContentList, 'sync', this.responseServer);
        },

        /*
        * Render View Element
        */
        render: function() {
            //
        },

        /**
		* Render view comment by model
		* @param Object channelContent Model instance
		*/
		addOne: function (channelContent) {
            if(channelContent.get('codigo_canal')){
                var view = new app.OutputChannelsItemView({
                    model: channelContent
                });

                this.$postsWrap.append( view.render().el );

                if( (this.channelsContentList.indexOf(channelContent) + 1) >= this.channelsContentList.length ) {
                    this.ready();
                }
            }
		},

		/**
		* Render all view Course of the collection
		*/
		addAll: function () {

            if(!this.channelsContentList.length) {
                this.$noResults.show();
            }else {
                this.$noResults.hide();
            }

			this.$postsWrap.html('');
			this.channelsContentList.forEach( this.addOne, this );
		},

        /**
        * fires libraries jscourseModel
        */
        ready: function () {
            if( typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        // Get data module
        onDataModule: function (e) {
            e.preventDefault();
            var module_code = $(e.target).val();

            if(module_code == window._tp.getModule['calendar']){
                this.$('#module-resource').html( this.templateCalendar );
            }

            if(module_code == window._tp.getModule['course']){
                this.$('#module-resource').html( this.templateCourse );
            }

            if(module_code == window._tp.getModule['blog']){
                this.$('#module-resource').html( this.templateBlog );
            }

            if(module_code == window._tp.getModule['program']){
                this.$('#module-resource').html( this.templateProgram );
            }

            this.ready();
            this.onClearCollection();
        },

        // Get data resource module
        onResourceModule: function (e) {
            e.preventDefault();

            var resource_module = $(e.target).val(),
                module_code = this.$('#codigo_modulo').val(),
                type = 'list';

            if(resource_module){
                this.channelsContentList.fetch({data: {tipo_contenido: module_code, id_contenido: resource_module, type: type}, reset: true});
            }

            this.onClearCollection();
        },

        // Clear collection list wiew
        onClearCollection: function () {
            if(this.channelsContentList.length){
                var collection = this.channelsContentList;
                _.each(_.clone(collection.models), function(model) {
                    model.clear();
                    collection.remove(model, {reset: true});
                });
            }
        },

        // Remove checkboxes cheched
        onNotificationGeneral: function (e) {
            e.preventDefault();
            var checkedChannels = this.$('.notification_channels').parent('[class*="icheckbox"]');

            for (var i = 0; i < checkedChannels.length; i++) {
                if (this.$(checkedChannels[i]).hasClass("checked")) {
                    this.$(checkedChannels[i]).iCheck('uncheck');
                }
            }
        },

        // Remove chechbox general
        onNotificationchannels: function () {
            // e.preventDefault();
            var checkedChannels = this.$('#notification_general').parent('[class*="icheckbox"]');

            if (this.$(checkedChannels).hasClass("checked")) {
                this.$(checkedChannels).iCheck('uncheck');
            }
        },

        addNotification: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );

            if(!data.codigo_modulo){
                window.Misc.showAlertBox( {text: 'Debes seleccionar un módulo', type: 'alert'} );
                return;
            }

            if(!data.codigo_recurso_modulo){
                var resource = '';

                if(data.codigo_modulo == window._tp.getModule['calendar']){
                    resource = 'un evento';
                }

                if(data.codigo_modulo == window._tp.getModule['course']){
                    resource = 'un curso';
                }

                if(data.codigo_modulo == window._tp.getModule['blog']){
                    resource = 'un blog';
                }

                if(data.codigo_modulo == window._tp.getModule['program']){
                    resource = 'una convocatoria';
                }

                window.Misc.showAlertBox( {text: 'Debes seleccionar ' + resource, type: 'alert'} );
                return;
            }

            if(!data.channel){
                window.Misc.showAlertBox( {text: 'Debes seleccionar mínimo un canal o la opción general', type: 'alert'} );
                return;
            }

            this.model.save( data, {wait: true} );

        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$sectionContent );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {
            var _this = this;

            window.Misc.removeSpinner({
                wrap: this.$sectionContent,
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox( this.configAlert );
                    this.onClearCollection();
                    this.clearFields();
                }else {
                    window.Misc.showAlertBox( this.configAlert );
                }
            }
        },

        clearFields: function () {
            this.$('#codigo_modulo').val('');
            this.$('#section-content-resource').remove();
            this.onNotificationchannels();
        }

    });

})(jQuery, this, this.document);

/**
* Class CategoriesProgramListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CategoriesProgramListView = Backbone.View.extend({

        el: '#category-content',
        template: _.template( ($('#categories-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-categories-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$searchState   = this.$('#codigo_estado');
            this.$formFilters   = this.$('#form-categories-filter');
            this.$searchNombre  = this.$('#nombre_categoria_proceso');
            this.$categoriesListSearchTable = this.$('#categories-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {
            var _this = this;
            this.categoriesListSearchTable = this.$categoriesListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.categoria.index') ),
                    data: function( data ) {
                        data.nombre_categoria_proceso   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_categoria_proceso', name: 'nombre_categoria_proceso' },
                    { data: 'descripcion_categoria_proceso', name: 'descripcion_categoria_proceso' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull(Route.route('convocatoria.categoria.edit', {categoria: full.codigo_categoria_proceso}) ) + '" title="Ver categoria" style="color:#3FC1A5">'+full.nombre_categoria_proceso+'</a>';
                        }
                    },
                    {
                        targets: 2,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.categoriesListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.$searchState.val('');

            this.categoriesListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.categoryProgramModel = new app.CategoryProgramModel();
            this.listenToOnce( this.categoryProgramModel, 'request', this.loadSpinner );

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                category_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'codigo_categoria_proceso': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        category_name: category_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.categoryProgramModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.categoriesListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class CategoryProductItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CategoryProductItemView = Backbone.View.extend({

        tagName: 'tr',
        template: _.template( ($('#category-product-item-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            //Init Attributes

            // Events Listener
            this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) )

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function (target, resp, opts) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('slow', function (){
                $(this).remove();
            });
        }

    });

})(jQuery, this, this.document);

/**
* Class CategoryProductListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CategoryProductListView = Backbone.View.extend({

        tagName: 'ul',
        events: {
            'change .valid-checkbox': 'onValidCheck',
            'ifChecked .valid-checkbox': 'onValidCheck'
        },
        parameters: {
            //dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            // Events Listener

            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );
            this.listenTo( this.collection, 'all', this.render );

        },

        /*
        * Render View Element
        */
        render: function(){

            var attributes = {},
            _this = this;

            // initialize reference
            this.$noResults = this.$('.no-results-filter');

            return this;
        },

        /**
        * Render view comment by model
        * @param Object CategoryProductModel Model instance
        */
        addOne: function (CategoryProductModel) {

            var view = new app.CategoryProductItemView({
                model: CategoryProductModel,
                parameters: {
                    dataFilter: this.parameters.dataFilter
                }
            });

            this.$el.find('tbody').append( view.render().el );

            // reload plugins
            if( typeof window.initComponent.icheckTrigger == 'function' && _.has($.fn, 'iCheck'))
            window.initComponent.icheckTrigger();
        },

        /**
        * Render all view participant of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            window.Misc.setSpinner( this.$('table') );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            window.Misc.removeSpinner({
                'wrap': this.$('table'),
                'direct': false
            });
        },

        /*
        * validate check multiples
        */
        onValidCheck: function (e) {
            var $elCheck = $(e.target);
            if ( $('.valid-checkbox:checked').length > 3 ) {

                if( $elCheck.data('iCheck') != undefined ) {
                    setTimeout(function(){ $elCheck.iCheck('uncheck'); }, 1);

                    return;
                }

                $elCheck.prop('checked', false);
            }
        }
   });

})(jQuery, this, this.document);

/**
* Class CategoryProgramCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.CategoryProgramCreateEditView = Backbone.View.extend({
        el: '#category-content',
        events: {
            'submit #form-category': 'addCategory'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            // Reference to elements
            this.$formCreate = this.$('#form-profession');
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$('#section-content') );
        },

        /**
        * Add new profession
        */
        addCategory: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true, patch:true} );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$('#section-content'),
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('convocatoria.categoria.edit',{categoria: this.model.get('codigo_categoria_proceso')}) ));
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        }
    });
})(jQuery, this, this.document);

/**
* Class ProgramCommitmentView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramCommitmentView = Backbone.View.extend({

        el: '#programs-content',
        template: _.template( ($('#program-commitment-tpl').html() || '') ),
        templateConfirm: _.template( ($('#commitment-confirm-tpl').html() || '') ),
        templateCommitmentChangeConfirm: _.template( ($('#program-comitment-change-confirm-tpl').html() || '') ),
        events: {
            'submit #form-program-commitment': 'onStore',
            'click .closed-commitment': 'onConfirm',
            'change #codigo_clase_empre_insti': 'onProgramClass'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            // Initialize attributes
         	this.$formCommitment = this.$('#form-program-commitment');

        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( target instanceof Backbone.Model )
                window.Misc.setSpinner( this.$formCommitment );
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if( typeof window.initComponent.select2Trigger == 'function' && _.has($.fn, 'select2') )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();

            if( typeof(window.initComponent.icheckTrigger) == 'function')
                window.initComponent.icheckTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$formCommitment,
                'direct': true
            });

            this.$formCommitment.find(':submit').removeClass('disabled');
        },

        /**
        * Store
        */
        onStore: function (e) {
            e.preventDefault();
            this.$formCommitment.find(':submit').addClass('disabled');
            var data = window.Misc.formToJson( e.target )
            data.codigo_registro_fase_usuario = this.model.get('codigo_registro_fase_usuario');
            this.model.save( data, {patch: true, wait: true,
                success: function (model, resp) {

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        txt = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        txt = listError;
                    }
                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            new PNotify({
                                title: 'Estado...',
                                text:  txt,
                                type: 'success',
                                addclass: "stack-custom2"

                            });
                        }else{
                           new PNotify({
                                title: 'Error!',
                                text: txt
                            });
                        }
                    }
                }
            });
        },

        /**
        * Notification Close Confirm
        */
        onConfirm: function (e) {
			e.preventDefault();

            var  data = window.Misc.formToJson(this.$formCommitment);
            data.codigo_registro_fase_usuario = this.model.get('codigo_registro_fase_usuario');
            data.action = 'close';

            _this = this

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm(this.model.toJSON()) ,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.model.save( data, {patch: true, wait:true,
                            success: function (model, resp) {

                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    txt = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    txt = listError;
                                }
                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        new PNotify({
                                            title: 'Estado...',
                                            text:  txt,
                                            type: 'success',
                                            addclass: "stack-custom2"

                                        });
                                    }else{
                                       new PNotify({
                                            title: 'Error!',
                                            text: txt
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },

        /*
        *   Confirm change program class
        */
        onProgramClass: function (e) {
            e.preventDefault();

            var  data = {},
                _this = this,
                text = '¿Realmente desea clasificar a empresa?';

            data.codigo_clase_empre_insti = $(e.target).val();

            if(this.$('#codigo_clase_empre_insti').val() == window._tp.getProgramClass['project']){
                text = '¿Realmente desea clasificar a proyecto?';
            }

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateCommitmentChangeConfirm({text: text}),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        window.Misc.setSpinner( _this.$formCommitment );
                        $.ajax({
                            type: 'PUT',
                            url: window.Misc.urlFull(Route.route('entidad.update', {entidad: _this.model.get('codigo_entidad')})),
                            data: data
                        }).done(function(resp) {

                            //complete proccess
                            if( resp.success !== undefined ) {
                                if( resp.success ){
                                    // complete proccess
                                    window.Misc.removeSpinner({
                                        'wrap': _this.$el,
                                        'direct': false
                                    });

                                    location.reload();
                                }else {
                                    window.Misc.showAlertBox({
                                        text: resp.errors !== undefined ? resp.errors : '...',
                                        type: 'success'
                                    });
                                    return false;
                                }
                            }
                        });
                    }
                }
            });
            this.acceptConfirm.render();
        }
   });

})(jQuery, this, this.document);

/**
* Class ProgramCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramCreateEditView = Backbone.View.extend({
        el: '#programs-content',
        templateSurvey: _.template( ($('#survey-program-tpl').html() || '') ),
        templateUrlExternal: _.template( ($('#url-external-program-tpl').html() || '') ),
        events: {
            'submit #form-program': 'addProgram',
            'change #tipo_convocatoria': 'onFields'
        },
        parameters: {
            'codigo_convocatoria': null
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            if(this.model.id){
                this.fieldsShow(this.$el.find('#tipo_convocatoria').val());
            }

            // Events Listener
            this.listenTo( this.model, 'change:codigo_convocatoria', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function() {
            // references
            this.$wrapperProgramPhases = this.$('#wrapper-render-phases');

            // Initialize attributes
            this.$wrapperImgToCrop = this.$('#wrap-program-uploader-tocrop');
            this.$formCreate = this.$('#form-program');

            this.ready();
            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();

            // render uploader and cropper of image
            this.setImgUploaderCrop();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            this.programPhasesListView = new app.ProgramPhasesListView({
                el: this.$wrapperProgramPhases,
                model: this.model,
                collection: this.collection
            });

            this.programPhasesListView.render();

            if( this.$('#section-channel-content').length > 0 ){
                // Render multiselect channel content
                this.channelContentView = new app.ChannelContentView({
                    el: this.$('#section-channel-content'),
                    parameters:{
                        id_contenido: this.model.get('codigo_convocatoria'),
                        tipo_contenido: window._tp.getModule['program']
                    }
                });
            }
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$('#section-content') );
        },

        /**
        * Add new program
        */
        addProgram: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true, patch:true} );
        },

        // Event change field
        onFields: function (e) {
            e.preventDefault();
            this.fieldsShow($(e.target).val());
        },

        // Render section url external and survey
        fieldsShow: function (param) {
            var urlExternalProgram = this.$el.find('#url-external-program');
            var surveyProgram = this.$el.find('#survey-program');

            if( param == window._tp.typeProgram['external'] ){
                urlExternalProgram.html( this.templateUrlExternal );
                $('#survey-section').remove();
            }

            if( param == window._tp.typeProgram['internal'] ){
                surveyProgram.html( this.templateSurvey );
                this.ready();
                $('#url-external-section').remove();
            }
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$('#section-content'),
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('convocatoria.edit',{convocatoria: this.model.get('codigo_convocatoria')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        // ===============================================================
		//              start of image uploader crop
		// ===============================================================

		/**
		* set image uploader crop
		*/
		setImgUploaderCrop: function () {

			var _this = this;

			this.$wrapperImgToCrop.imageUploaderCrop({
				formCrop: this.$('#form-program'),
				imgCrop: this.$('#img-program-tocrop'),
				previewImg: this.$('#program-preview-tocrop'),
				uploaderImg: this.$('#uploader-program-image'),
				templateImgUploader: 'qq-img-uploader-crop-template',
                btnToCrop: this.$('#btn-to-crop'),
				configImg: {
                    maxWidthImg : 590 * 4,
					maxHeightImg : 354 * 4,
					minWidthImg : 590,
					minHeightImg : 354
				},
				uploadding: {
					inputName: 'file',
					endpoint: document.url + Route.route('file.temp'),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content')
					}
				},
				cropping: {
					endpoint: document.url + Route.route('file.crop'),
					params: {}
				},
				extraDropzones: [this.$('#image-crop-program')],
				// Events handlers
				callbacks: {
					onLoadImg: function ($uploaderImg, id, name) {

						window.Misc.setSpinner( $uploaderImg );
					},
					onCompleteLoad: function ($uploaderImg, id, name, res) {
						$uploaderImg.find('.qq-uploader').css( {'border': 'none'} );

						window.Misc.removeSpinner({
							'wrap': $uploaderImg,
							'direct': false
						});

                        if(res.success){
                            window.Misc.showAlertBox({
                                text: 'La imagen ha sido cargada correctamente, por favor recortela antes de enviar el formulario!!',
                                type: 'info'
                            });
                        }
					},
					onCropping: function (jcrop_img) {
						window.Misc.setSpinner( this.$element.find('.iuc__content-image-to-crop') );
					},
					onCropComplete: function (jcrop_img, resp, jqXHR) {
						// response success or error
						var confCrop = {},
							type = resp.success ? 'success' : 'alert',
							text = resp.success ?
								(resp.message !== undefined ? resp.message : '')
								: resp.errors;

						if( _.isObject( resp.errors ) ){

							var listError = '<ul>';

							$.each(resp.errors, function(field, item) {
								 listError += '<li>'+ item[0] +'</li>';
							});
							listError += '</ul>';

							text = listError;
						}

						var conf = {
							wrapper: this.$element.find('.iuc__content-image-to-crop'),
							text: text,
							type: type
						};
						confCrop = $.extend({}, _this.configAlert, conf);

						if( resp.success !== undefined ) {

                            if( resp.success ){
                                _this.$('[name="imagen_convocatoria"]').val(resp.file_path);
                                window.Misc.showAlertBox( confCrop );
							}else{
								window.Misc.showAlertBox( confCrop );
							}
						}

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
					},
					onCropError: function (jcrop_img, jqXHR, error) {
						var confCrop = {},
							conf = {
								wrapper: this.$element.find('.iuc__content-image-to-crop'),
								text: 'La imagen no puede ser ajustada.',
								type: 'alert',
								close: true
							};

						confCrop = $.extend({}, _this.configAlert, conf);

						window.Misc.removeSpinner({
							'wrap': this.$element.find('.iuc__content-image-to-crop'),
							'direct': false
						});
						window.Misc.showAlertBox( confCrop );
					}
				},
                messages: window._tp.messages,
                showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});
		}
    });
})(jQuery, this, this.document);

/**
* Class ProgramDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramDetailView = Backbone.View.extend({

        el: '#programs-content',
        template: _.template( ($('#program-detail-tpl').html() || '') ),
        templateAldea: _.template( ($('#program-participants-tpl').html() || '') ),
        templateProgramUser: _.template( ($('#program-user-tpl').html() || '') ),
        templateProgramEntity: _.template( ($('#program-entity-tpl').html() || '') ),
        templateConfirm: _.template( ($('#turn-confirm-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport',
            'click .confirm-turn': 'onConfirm',
            'click #history-back': 'onBack'
        },
        parameters: {
            dataFilter: {},
            tab: 'inscritos'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if(!_.isUndefined(opts) && _.isObject(opts.parameters))
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            // overwrite model id attribute
            if( this.model.changed.codigo_convocatoria !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_convocatoria';
                this.model.set( {'codigo_convocatoria': this.model.get('codigo_convocatoria')}, {'silent':true} );
            }

            if (this.model.get('codigo_orientacion_convocatoria') == window._tp.orientationProgram['user']) {
                switch(this.model.get('codigo_convocatoria')) {
                    default:
                        this.$('#grid-container').html( this.templateProgramUser( this.model.toJSON()) );
                        this.$searchordenEmail = this.$('#email');
                        this.$searchordenPhase = this.$('#phase');
                        this.$searchordenNumber = this.$('#number_register');
                        this.$searchordenCity = this.$('#city');
                        this.renderProgramUser();
                    break;
                }
            }else {
                switch(this.model.get('codigo_convocatoria')) {
                    case window._tp.getProgram['invitation_entrepreneurs']:

                        this.$('#grid-container').html( this.templateAldea( this.model.toJSON()) );
                        this.$searchordenEmail = this.$('#email');
                        this.$searchordenPhase = this.$('#phase');
                        this.$searchordenNumber = this.$('#number_register');
                        this.$searchordenEntrepreneurship = this.$('#emprendimiento');
                        this.$searchordenNotified = this.$('#visualizacion');
                        this.$searchordenSortby = this.$('#sortby');
                        this.$searchordenScoring = this.$('#scoring');
                        this.$searchordenSortby_2 = this.$('#sortby_2');
                        this.$searchordenScoring_2 = this.$('#scoring_2');
                        this.renderAldea();
                    break;

                    default:
                        this.$('#grid-container').html( this.templateProgramEntity( this.model.toJSON()) );
                        this.$searchordenNumber = this.$('#number_register');
                        this.$searchordenEmail = this.$('#email');
                        this.$searchordenEntrepreneurship = this.$('#emprendimiento');
                        this.$searchordenCity = this.$('#city');
                        this.renderProgramEntity();
                    break;
                }
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        renderAldea: function () {
            var _this = this;

            this.$gridSearchTable = this.$('#participants-search-table');
            this.gridSearchTable = this.$gridSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                searching: false,
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.usuario.index') ),
                    data: function( data ) {
                        data.program = _this.model.get('codigo_convocatoria');
                        data.emprendimiento = _this.$searchordenEntrepreneurship.val();
                        data.email = _this.$searchordenEmail.val();
                        data.phase = _this.$searchordenPhase.val();
                        data.visualizacion = _this.$searchordenNotified.val();
                        data.sortby = _this.$searchordenSortby.val();
                        data.scoring = _this.$searchordenScoring.val();
                        data.number_register = _this.$searchordenNumber.val();
                        data.sortby_2 = _this.$searchordenSortby_2.val();
                        data.scoring_2 = _this.$searchordenScoring_2.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_entidad', name: 'nombre_entidad' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'fecha_registro_fase_usuario', name: 'fecha_registro_fase_usuario' },
                    { data: 'nombre_fase', name: 'nombre_fase' },
                    { data: 'nombre_estado', name: 'nombre_estado' },
                    { data: 'total_evaluation', name: 'total_evaluation' },
                    { data: 'codigo_registro_fase_usuario', name: 'codigo_registro_fase_usuario' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    },
                    {
                        targets: 2,
                        render: function ( data, type, full, row ) {
                            return data + ' <br>' + full.correo_electronico;
                        }
                    },
                    {
                        targets: 7,
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {

                            if( full.visualizacion_usuario ) {
                                return '<a href="#" title="Desactivar notificación" class="btn btn-default btn-xs confirm-turn" data-turn="false" data-register="'+full.codigo_registro_fase_usuario+'" data-scoring="'+full.total_evaluation+'" > <i class="fa fa-toggle-on"></i></a>';
                            }else {
                                return '<a href="#" title="Activar notificación" class="btn btn-default btn-xs confirm-turn" data-turn="true" data-register="'+full.codigo_registro_fase_usuario+'" data-scoring="'+full.total_evaluation+'"> <i class="fa fa-toggle-off"></i></a>';
                            }
                        }
                    },
                    {
                        targets: 8,
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} );
                        }
                    }
                ]
            });
        },

        /**
        * render program user
        */
        renderProgramUser: function (data) {
            var _this = this;

            this.$gridSearchTable = this.$('#program-user-search-table');
            this.gridSearchTable = this.$gridSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                searching: false,
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.usuario.index') ),
                    data: function( data ) {
                        data.program = _this.model.get('codigo_convocatoria');
                        data.email = _this.$searchordenEmail.val();
                        data.phase = _this.$searchordenPhase.val();
                        data.number_register = _this.$searchordenNumber.val();
                        data.city = _this.$searchordenCity.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'correo_electronico', name: 'correo_electronico' },
                    { data: 'nombre_ciudad', name: 'nombre_ciudad' },
                    { data: 'fecha_registro_fase_usuario', name: 'fecha_registro_fase_usuario' },
                    { data: 'nombre_fase', name: 'nombre_fase' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    }
                ]
            });
        },

        /**
        * render program entity
        */
        renderProgramEntity: function (data) {
            var _this = this;

            this.$gridSearchTable = this.$('#participants-search-table');
            this.gridSearchTable = this.$gridSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                searching: false,
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.usuario.index') ),
                    data: function( data ) {
                        data.program = _this.model.get('codigo_convocatoria');
                        data.number_register = _this.$searchordenNumber.val();
                        data.email = _this.$searchordenEmail.val();
                        data.emprendimiento = _this.$searchordenEntrepreneurship.val();
                        data.city = _this.$searchordenCity.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_entidad', name: 'nombre_entidad' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'nombre_ciudad', name: 'nombre_ciudad' },
                    { data: 'fecha_registro_fase_usuario', name: 'fecha_registro_fase_usuario' },
                    { data: 'nickname_usuario', name: 'nickname_usuario'}
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    },
                    {
                        targets: 2,
                        render: function ( data, type, full, row ) {
                            return data + ' <br>' + full.correo_electronico;
                        }
                    },
                    {
                        targets: 5,
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlPlatform('proyecto/' + data) + '" title="Ver emprendimiento" class="btn btn-default btn-xs" ><i class="fa fa-file-text"></i></a>';
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$gridSearchTable );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$gridSearchTable,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.gridSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenEmail.val('');
            this.$searchordenNumber.val('');


            if (this.model.get('codigo_orientacion_convocatoria') == window._tp.orientationProgram['user']) {
                switch(this.model.get('codigo_convocatoria')) {
                    default:
                        this.$searchordenPhase.val('1');
                        this.$searchordenCity.val('');
                    break;
                }
            }else {
                switch(this.model.get('codigo_convocatoria')) {
                    case window._tp.getProgram['invitation_entrepreneurs']:
                        this.$searchordenEntrepreneurship.val('');
                        this.$searchordenPhase.val('1');
                        this.$searchordenNotified.val('');
                        this.$searchordenSortby.val('');
                        this.$searchordenScoring.val('');
                        this.$searchordenSortby_2.val('');
                        this.$searchordenScoring_2.val('');
                    break;

                    default:
                        this.$searchordenEntrepreneurship.val('');
                        this.$searchordenCity.val('');
                    break;
                }
            }

            this.gridSearchTable.ajax.reload();
        },

        /**
        * confirm turn
        */
        onConfirm: function (e) {
            e.preventDefault();

            this.participantProgramModel = new app.ParticipantProgramModel();
            this.listenToOnce( this.participantProgramModel, 'request', this.loadSpinner );

            var data = {
                turn: $(e.currentTarget).data('turn'),
                codigo_registro_fase_usuario: $(e.currentTarget).data('register')
            },
            _this = this

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm(this.model.toJSON()) ,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.participantProgramModel.save( data, {patch: true, wait:true,
                            success: function (model, resp) {

                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    txt = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    txt = listError;
                                }
                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        new PNotify({
                                            title: 'Estado...',
                                            text:  txt,
                                            type: 'success',
                                            addclass: "stack-custom2"

                                        });
                                        _this.gridSearchTable.ajax.reload( null, false );
                                    }else{
                                       new PNotify({
                                            title: 'Error!',
                                            text: txt
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },

        /**
        * Filter export
        */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$('#form-filter-program'));
            data.program = this.model.get('codigo_convocatoria');
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'convocatoria.reporte.index', data) ) );
        },

        /**
        * Return to history DOM
        */
        onBack: function (e) {
            e.preventDefault();

            window.history.back();
        }
   });

})(jQuery, this, this.document);

/**
* Class ProgramDocumenterView extends of Backbone View
* @author TuProyecto || Desarrolladores : @xindykatalina | @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramDocumenterView = Backbone.View.extend({

        el: '#programs-content',
        template: _.template( ($('#program-documenter-tpl').html() || '') ),
        events: {
            'submit #form-documenter': 'onStore'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender', 'onReadyFile', 'onCompleteLoadFile');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.categoryProductsList = new app.CategoryProductsList();
            this.resultEvaluationList = new app.ResultEvaluationList();

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change:codigo_registro_fase_usuario', this.render );
            this.listenTo(this.model, 'request', this.loadSpinner);
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$wrapperCategory = this.$('#categories-list-product');
            this.$wrapperResult = this.$('#result-list-evaluation');
            this.$uploaderFile = this.$('#attach-file-program-documenter');

            // overwrite model id attribute
            if( this.model.changed.codigo_registro_fase_usuario !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_registro_fase_usuario';
                this.model.set({'codigo_registro_fase_usuario': this.model.get('codigo_registro_fase_usuario')}, {'silent':true});
            }

            // Initialize attributes
         	this.$formDocumenter = this.$('#form-documenter');

            this.referenceViews();
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
            this.renderUploaderFile();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();

            if( typeof(window.initComponent.autosizeTrigger) == 'function')
                window.initComponent.autosizeTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            // instance of Category product view
            this.categoryProductListView = new app.CategoryProductListView({
                el: this.$wrapperCategory,
                collection: this.categoryProductsList,
                parameters: {
                    //
                }
            });

            this.categoryProductListView.render();
            this.categoryProductsList.fetch({ data:{'register':this.model.get('codigo_registro_fase_usuario')}, reset:true });

            // instance of participant program view
            this.resultEvaluationListView = new app.ResultEvaluationListView({
                el: this.$wrapperResult,
                collection: this.resultEvaluationList,
                parameters: {
                    //
                }
            });

            this.resultEvaluationListView.render();
            this.resultEvaluationList.fetch({ data:{'register':this.model.get('codigo_registro_fase_usuario')}, reset:true });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {
            if( target instanceof Backbone.Model )
                window.Misc.setSpinner( this.$formDocumenter );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$formDocumenter,
                'direct': true
            });

            this.$formDocumenter.find(':submit').removeClass('disabled');
        },

        /**
        * Store
        */
        onStore: function (e) {
            e.preventDefault();
            this.$formDocumenter.find(':submit').addClass('disabled');
            var data = window.Misc.formToJson( e.target )
            data.codigo_registro_fase_usuario = this.model.get('codigo_registro_fase_usuario');
            this.model.save( data, {patch: true, wait: true,
                success: function (model, resp) {

                    // response success or error
                    var type = resp.success ? 'success' : 'alert',
                        txt = resp.success ?
                            (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        txt = listError;
                    }
                    //complete proccess
                    if( resp.success !== undefined ){
                        if( resp.success ){
                            new PNotify({
                                title: 'Estado...',
                                text:  txt,
                                type: 'success',
                                addclass: "stack-custom2"

                            });
                        }else{
                           new PNotify({
                                title: 'Error!',
                                text: txt
                            });
                        }
                    }
                }
            });
        },

        // ==============================================
		//           start attachment uploader
		// ==============================================
		/**
		* render files uploader
		*/
		renderUploaderFile: function () {
			var _this = this;

			this.$uploaderFile.fineUploader({
				debug: false,
				template: 'qq-attachments-template',
				request: {
					inputName: 'file',
					endpoint: window.Misc.urlFull(Route.route('adjunto.documentador.index')),
					customHeaders: {
						'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
						'X-XSRF-TOKEN': window.Misc.getCsrf().getCookie('XSRF-TOKEN')
					},
					params: {
						'_token': $('meta[name="csrf-token"]').attr('content'),
                        'codigo_registro_fase_usuario': this.model.get('codigo_registro_fase_usuario')
					}
				},
				thumbnails: {
					placeholders: {
						waitingPath: window.Misc.urlFull('img/waiting-generic.png'),
						notAvailablePath: window.Misc.urlFull('img/not_available-generic.png')
					}
				},
				autoUpload: true,
				multiple: false,
				validation: {
					allowedExtensions: ['pdf'],
					itemLimit: 0,
					stopOnFirstInvalidFile: false,
					sizeLimit: (8 * 1024) * 1024 // 8 MB = (8 * 1024) * 1024 bytes
				},
				// Events handlers
				callbacks: {
					onSubmitted: _this.onReadyFile,
					onComplete: _this.onCompleteLoadFile,
                    onStatusChange: function (id, oldStatus, newStatus) {

                        if(newStatus == qq.status['UPLOAD_SUCCESSFUL']) {

                            // $element.find('.qq-attachment-required').val(dataDeliverable.direccion_adjunto);
                            window.setTimeout(function () {
                                var $itemFile = _this.$uploaderFile.fineUploader('getItemByFileId', id);
                                _this.itemWasLoaded( $itemFile, {'direccion_adjunto': _this.model.get('adjunto_carta_notificacion').direccion_adjunto} );
                            }, 500);
                        }
                    }
				},
				dragAndDrop: {
					extraDropzones: []
				},
                text: {
                    fileInputTitle: 'Carga un archivo',
                    failUpload: 'La carga falló',
                    paused: 'Pausado',
                    waitingForResponse: 'Procesando...'
                },
                messages: window._tp.messages,
				showMessage: function (message) {
                    return window.Misc.alertDialog({
                        text: message
                    });
				},
				showConfirm: function (message) {
					var promise = new qq.Promise();

                    window.Misc.confirmDialog({
                        text: message,
                        onConfirm: function (notice, result) {
                            return promise.success(result);
                        },
                        onCancel: function () {
                            return promise.failure();
                        }
                    });
					return promise;
				},
				showPrompt: function (message, defaultValue) {
					var promise = new qq.Promise();

                    window.Misc.promptDialog({
                        text: message,
                        prompt_default: defaultValue,
                        onConfirm: function (notice, val) {
                            return promise.success(val);
                        },
                        onCancel: function () {
                            return promise.failure('');
                        }
                    });
					return promise;
				}
			});

            // add initial file
			if( !_.isEmpty(this.model.get('adjunto_carta_notificacion')) ) {
				this.$uploaderFile.fineUploader('addInitialFiles', [this.model.get('adjunto_carta_notificacion')]);
			}
		},

        /**
        * when the file is put over loader
        * @param Number id
        * @param String name
        */
        onReadyFile: function (id, name) {
        	this.ready();
        },

        /**
		* complete upload of file
		* @param Number id
		* @param Strinf name
		* @param Object resp
		*/
		onCompleteLoadFile: function (id, name, resp) {

			var $itemFile = this.$uploaderFile.fineUploader('getItemByFileId', id);
			this.$uploaderFile.fineUploader('setUuid', id, resp.uuid);
			this.itemWasLoaded($itemFile, resp);
		},

        /**
		* when item was loaded
        * @param $itemFile Element
        * @param fileObj Object
		*/
		itemWasLoaded: function ($itemFile, fileObj) {

			$itemFile.find('.preview-link').attr('href', fileObj.direccion_adjunto);
		}
   });

})(jQuery, this, this.document);

/**
* Class ProgramItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramItemView = Backbone.View.extend({
        tagName: 'li',
        template: _.template( ($('#program-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-program-tpl').html() || '') ),
        events: {
            'click .btn-active': 'onModalConfirm',
            'click .btn-inactive': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );
            return this;
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();

            var _this = this,
                action = $(e.target).attr('data-value'),
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm( {action: action} ),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );

                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ProgramListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramListView = Backbone.View.extend({

        el: '#programs-content',
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // initialize reference to elements
            this.$formFilter = this.$('#form-program-filter');
            this.$postsWrap = this.$('#tp_list-content-article');
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$blockFiltersMenu = this.$('#content-form-program-filter');
            this.$noResults = this.$('#article-list > .no-results-filter');

			// set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'nameForm': '#form-program-filter',
						'data': _this.parameters.dataFilter
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));

            // Events Listener custome
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.on('getdata', this.getData);
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        render: function () {
            var _this = this;
            // set block filter
            this.$blockFiltersMenu.each(function(index, el) {
                var blockFilterMenu = new app.FilterData({
                    el: el,
                    collection: _this.collection,
                    parameters: {
                        'nameForm': _this.$formFilter,
                        'callBackFilter': function (newDataFilter) {

                            // navigate to route
                            app.AppRouter.navigate(
                                Route.route('convocatoria.index'),
                                {trigger: false, replace: true}
                            );
                            _this.getData(newDataFilter, true);
                        },
                        'dataFilter': _.extend({}, _this.parameters.dataFilter)
                    }
                });
            });
        },

        /**
        * get reset data
        * @param dataFilter Object
        * @param replace Boolean
        */
        getData: function  (dataFilter, replace) {
            dataFilter || (dataFilter = {});
            replace || (replace = false);

            // if data replaced to override dataFilter
            if(replace) {
                _.extend(this.parameters.dataFilter, _.omit(this.parameters.dataFilter, function (value, key, object) {
                    if( !_.findKey(dataFilter, key) ) {
                        delete object[key];
                    }
                    return !_.findKey(dataFilter, key);
                }), dataFilter);
            }else{
                _.extend(this.parameters.dataFilter, dataFilter);
            }

            var passedPage = parseInt(this.parameters.dataFilter.page),
                firstPage = this.collection.state.firstPage,
                pageSize = this.collection.state.pageSize;

            // Calculate passed page from query params
            passedPage = !_.isNaN(passedPage) ? (firstPage && passedPage) || passedPage - 1 : firstPage;

            this.collection.getPage(passedPage, {
                reset: true,
                data: _.clone(this.parameters.dataFilter)
            });
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof(window.initComponent.datepickerTrigger) == 'function'){
                window.initComponent.datepickerTrigger();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object programModel Model instance
		*/
		addOne: function (programModel) {

		   var view = new app.ProgramItemView({
				model: programModel,
				parameters: {
					dataFilter: this.parameters.dataFilter
				}
			});

			this.$postsWrap.append( view.render().el );

            if( (this.collection.indexOf(programModel) + 1) >= this.collection.length ) {
                this.ready();
            }
		},

		/**
		* Render all view Course of the collection
		*/
		addAll: function () {
            if(!this.collection.length) {
                this.$noResults.show();
                window.Misc.removeSpinner({'wrap': this.$postsWrap});
            }else {
                this.$noResults.hide();
            }

			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$postsWrap );
        },

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {

			window.Misc.removeSpinner({
				'wrap': this.$postsWrap,
				'direct': false
			});

			window.Misc.removeSpinner({'wrap': this.$postsWrap})

			// set result count
			this.resultCount(this.collection.state);
		},

		/**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {
            var fromResult = 0,
                toResult = 0;

			if( !(this.collection instanceof Backbone.PageableCollection) )
				return;

            if(this.collection.state.totalPages){
                fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1;
            }

			toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
   });

})(jQuery, this, this.document);

/**
* Class ProgramPhasesItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramPhasesItemView = Backbone.View.extend({
        tagName: 'li',
        className: 'dd-item dd3-item',
        templatePhases: _.template( ($('#item-phases-tpl').html() || '') ),
        templateConfirm: _.template( ($('#phase-active-tpl').html() || '') ),
        events: {
            'click .edit-phase': 'onEdit',
            'click .active-phase': 'onModalConfirm',
            'click .inactive-phase': 'onModalConfirm',
        },
		parameters: {
		   template: 'templatePhases'
		},
        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            this.$el.data('codigo_fase', this.model.get('codigo_fase'));
            this.$el.data('orden_fase', this.model.get('orden_fase'));

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
			this.$el.html( this[this.parameters.template](attributes) );

            return this;
        },

        /*
        * Modal edit content
        */
        onEdit: function (e) {
            e.preventDefault();

            this.programPhasesWindow = new app.ProgramPhasesWindow({
                model: this.model,
                parameters: {
                    data:{
                        codigo_fase: this.model.get('codigo_fase'),
                    }
                }
            });
            this.programPhasesWindow.render();
        },

        /*
        * Modal Confirm
        */
        onModalConfirm: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                data = {
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: this.templateConfirm,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        this.model.save(data, {wait: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },
    });

})(jQuery, this, this.document);

/**
* Class ProgramPhasesListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramPhasesListView = Backbone.View.extend({
        template: _.template( ($('#item-phases-tpl').html() || '') ),
        events: {
            'change .dd': 'onGetNestable',
            'click #add-program-phase': 'onModalProgramPhases'
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Collection phases
            // this.collection.comparator = 'orden_fase';

            // Events Listener
            this.listenTo( this.collection, 'change', this.render );
			this.listenTo( this.collection, 'add', this.addPhase );
			this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
			this.listenTo( this.collection, 'sync', this.responseServer);

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {
            // Reference to elements
            this.$wrapperPhases = this.$('#nestable');
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configNestable == 'function' ){
                window.initComponent.configNestable();
            }

            if( typeof window.initComponent.validateForm == 'function' ){
                window.initComponent.validateForm();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object phase Model instance
		*/
		addPhase: function (phase) {

            var view = new app.ProgramPhasesItemView({
				model: phase,
				parameters: _.extend(this.parameters, {
					template: 'templatePhases'
				})
			});

			this.$wrapperPhases.find('ol').append( view.render().el );

		},

        /**
		* Render all view Course of the collection
		*/
		addAll: function () {
			this.$wrapperPhases.html('');
			this.collection.forEach( this.addPhase, this );
		},

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$wrapperPhases );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
        * Change position
        */
        onGetNestable: function (e) {
            var _this = this;
            var sortedItems = $(e.target).nestable('serialize');

            _.each(sortedItems, function (sortItem, indx) {
                sortItem.orden_fase = indx + 1;
            });

            $.post( window.Misc.urlFull( Route.route('convocatoria.fase.orden') ), {
                '_token': $('meta[name=csrf-token]').attr('content'),
                data: sortedItems
            }).success( function (resp){

                window.Misc.removeSpinner({
                    wrap: _this.$el,
                    direct: false
                });

                //complete proccess
                if( resp.success !== undefined ) {
                    if( resp.success ){
                        window.Misc.showAlertBox({
                            text: resp.message,
                            type: 'success',
                            closeTime: 5000
                        });

                        // Sort new collection
                        _this.collection.set(sortedItems, {merge:true, add:false, remove:false});
                    }else {
                        window.Misc.showAlertBox({
                            text: resp.errors,
                            type: 'alert',
                            closeTime: 5000
                        });

                        // Sort initial collection
                        _this.addAll();
                    }
                }
            });
        },

        /**
        * Modal program phases
        */
        onModalProgramPhases: function (e) {
            e.preventDefault();

            //  Program phase model
            this.phaseModel = new app.PhaseModel();

            this.listenToOnce( this.phaseModel, 'change:codigo_convocatoria', function (model) {
                this.collection.add(model);
            });

            this.programPhasesWindow = new app.ProgramPhasesWindow({
                model: this.phaseModel,
                parameters: {
                    data:{
                        codigo_convocatoria: this.model.get('codigo_convocatoria')
                    }
                }
            });
            this.programPhasesWindow.render();
        }
   });

})(jQuery, this, this.document);

/**
* Class ResultEvaluationItemView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ResultEvaluationItemView = Backbone.View.extend({

        tagName: 'tr',
        template: _.template( ($('#result-evaluation-item-tpl').html() || '') ),
        events: {
            // 
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */ 
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            //Init Attributes

            // Events Listener
            this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) )

            return this;
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {

            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function (target, resp, opts) {
            
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /*
        * Remove View Element
        */
        remove: function(){
            var _this = this;
            this.$el.fadeOut('slow', function (){
                $(this).remove();
            });
        }

    });

})(jQuery, this, this.document);


/**
* Class ResultEvaluationListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ResultEvaluationListView = Backbone.View.extend({

        tagName: 'ul',
        events: {
            //
        },
        parameters: {
            //dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            // Events Listener

            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner );
            this.listenTo( this.collection, 'sync', this.responseServer );
            this.listenTo( this.collection, 'all', this.render ); 

        },

        /*
        * Render View Element
        */
        render: function(){

            var attributes = {},
            _this = this;

            // initialize reference
            this.$noResults = this.$('.no-results-filter');

            return this;
        },

        /**
        * Render view comment by model
        * @param Object ResultEvaluationModel Model instance
        */
        addOne: function (ResultEvaluationModel) {

            var view = new app.ResultEvaluationItemView({
                model: ResultEvaluationModel,
                parameters: {
                    dataFilter: this.parameters.dataFilter
                }
            });

            this.$el.find('tbody').append( view.render().el );
        },

        /**
        * Render all view participant of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            window.Misc.setSpinner( this.$('table') );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            window.Misc.removeSpinner({
                'wrap': this.$('table'),
                'direct': false
            });
        }
   });

})(jQuery, this, this.document);






/**
* Class IndustriesListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.IndustriesListView = Backbone.View.extend({

        el: '#industry-content',
        template: _.template( ($('#industry-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-industry-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$searchState   = this.$('#codigo_estado');
            this.$formFilters   = this.$('#form-industry-filter');
            this.$searchNombre  = this.$('#nombre_categoria_proyecto');
            this.$industryListSearchTable = this.$('#industry-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {
            var _this = this;
            this.industryListSearchTable = this.$industryListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('entidad.industria.index') ),
                    data: function( data ) {
                        data.nombre_categoria_proyecto   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_categoria_proyecto', name: 'nombre_categoria_proyecto' },
                    { data: 'descripcion_categoria_proyecto', name: 'descripcion_categoria_proyecto' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull(Route.route('entidad.industria.edit', {industria: full.codigo_categoria_proyecto}) ) + '" title="Ver industria" style="color:#3FC1A5">'+full.nombre_categoria_proyecto+'</a>';
                        }
                    },
                    {
                        targets: 2,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.industryListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.$searchState.val('');

            this.industryListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.industryModel = new app.IndustryModel();
            this.listenToOnce( this.industryModel, 'request', this.loadSpinner );

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                industry_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'codigo_categoria_proyecto': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        industry_name: industry_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.industryModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.industryListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class IndustryCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.IndustryCreateEditView = Backbone.View.extend({
        el: '#industry-content',
        events: {
            'submit #form-industry': 'addIndustry'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            // Reference to elements
            this.$formCreate = this.$('#form-industry');
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$('#section-content') );
        },

        /**
        * Add new industry
        */
        addIndustry: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true, patch:true} );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$('#section-content'),
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('entidad.industria.edit',{industria: this.model.get('codigo_categoria_proyecto')}) ));
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        }
    });
})(jQuery, this, this.document);

/**
* Class ProjectsListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProjectsListView = Backbone.View.extend({

        el: '#entity-content',
        template: _.template( ($('#projects-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-project-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$searchState   = this.$('#codigo_estado');
            this.$formFilters   = this.$('#form-projects-filter');
            this.$searchNombre  = this.$('#nombre_proyecto');
            this.$projectsListSearchTable = this.$('#projects-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {
            var _this = this;
            this.projectsListSearchTable = this.$projectsListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('entidad.index') ),
                    data: function( data ) {
                        data.text   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'text', name: 'text' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    //
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.projectsListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.$searchState.val('');

            this.projectsListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.projectModel = new app.ProjectModel();
            this.listenToOnce( this.projectModel, 'request', this.loadSpinner );

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                project_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'id': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        project_name: project_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.projectModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.projectsListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ProjectStageCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProjectStageCreateEditView = Backbone.View.extend({
        el: '#stage-content',
        events: {
            'submit #form-project-stage': 'addProjectStage'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            // Reference to elements
            this.$formCreate = this.$('#form-project-stage');
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$('#section-content') );
        },

        /**
        * Add new project stage
        */
        addProjectStage: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true, patch:true} );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$('#section-content'),
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('entidad.etapa.edit',{etapa: this.model.get('codigo_etapa_proyecto')}) ));
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        }
    });
})(jQuery, this, this.document);

/**
* Class ProjectStagesListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProjectStagesListView = Backbone.View.extend({

        el: '#stage-content',
        template: _.template( ($('#project-stages-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-project-stages-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$searchState   = this.$('#codigo_estado');
            this.$formFilters   = this.$('#form-project-stages-filter');
            this.$searchNombre  = this.$('#nombre_etapa_proyecto');
            this.$projectStagesListSearchTable = this.$('#project-stages-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {
            var _this = this;
            this.projectStagesListSearchTable = this.$projectStagesListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('entidad.etapa.index') ),
                    data: function( data ) {
                        data.nombre_etapa_proyecto   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_etapa_proyecto', name: 'nombre_etapa_proyecto' },
                    { data: 'descripcionetapa_proyecto', name: 'descripcionetapa_proyecto' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull(Route.route('entidad.etapa.edit', {etapa: full.codigo_etapa_proyecto}) ) + '" title="Ver etapa" style="color:#3FC1A5">'+full.nombre_etapa_proyecto+'</a>';
                        }
                    },
                    {
                        targets: 2,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.projectStagesListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.$searchState.val('');

            this.projectStagesListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.projectStageModel = new app.ProjectStageModel();
            this.listenToOnce( this.projectStageModel, 'request', this.loadSpinner );

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                project_stage_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'codigo_etapa_proyecto': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        project_stage_name: project_stage_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.projectStageModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.projectStagesListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class RoleCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.RoleCreateEditView = Backbone.View.extend({
        el: '#programs-content',
        templateMultiSelectAdministrator: _.template( ($('#multiselect-administrator-tpl').html() || '') ),
        templateMultiSelectPlatform: _.template( ($('#multiselect-platform-tpl').html() || '') ),
        events: {
            'submit #form-role': 'addRole'
        },
        parameters: {
            'role': ''
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // references
            this.$wrapperCourseUsers = this.$('#wrapper-render-users');

            // Collection permissions
            this.modulePermissionsAdministratorList = new app.ModulePermissionsList();
            this.modulePermissionsPlatformList = new app.ModulePermissionsList();

            // Events Listener
            this.listenTo( this.model, 'change:id', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.modulePermissionsAdministratorList, 'reset', this.loadPermissions );
            this.listenTo( this.modulePermissionsPlatformList, 'reset', this.loadPermissions );
        },

        /*
        * Render View Element
        */
        render: function() {
            this.referenceViews();
            this.$multipleSelectAdministrator = this.$('#multiple-select-administrator');
            this.$multipleSelectPlatform = this.$('#multiple-select-platform');

            if(this.$('li[role="permissions_administrator"]').length) {
                // Collection permissons administrator
                this.modulePermissionsAdministratorList.fetch( {data: {role: this.model.get('id'), type: window._tp.getTypeModule['administrator']}, reset: true} );
            }

            console.log(this.$('li[role="permissions_platform"]').length);
            if(this.$('li[role="permissions_platform"]').length) {
                // Collection permissions platform
                this.modulePermissionsPlatformList.fetch( {data: {role: this.model.get('id'), type: window._tp.getTypeModule['platform']}, reset: true} );
            }
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.multiselectTrigger == 'function' ){
                window.initComponent.multiselectTrigger();
            }
        },

        loadPermissions: function () {
            var attributesAdministrator = {};
            attributesAdministrator.role = this.model.get('id');
            attributesAdministrator.permissionsAdministrator = this.modulePermissionsAdministratorList.toJSON();
            this.$multipleSelectAdministrator.html( this.templateMultiSelectAdministrator( attributesAdministrator ) );

            var attributesPlatform = {};
            attributesPlatform.role = this.model.get('id');
            attributesPlatform.permissionsPlatform = this.modulePermissionsPlatformList.toJSON();
            // attributesPlatform.permissionsPlatform = [];
            this.$multipleSelectPlatform.html( this.templateMultiSelectPlatform( attributesPlatform ) );

            this.ready();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            var userRolListView = new app.UserRoleListView({
                el: this.$wrapperCourseUsers,
    			model: this.model,
                collection: this.collection,
    			parameters: _.extend(this.parameters, {
    				template: 'templateUserRole'
    			})
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$('#section-content') );
        },

        /**
        * Add new role
        */
        addRole: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true, patch:true} );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$('#section-content'),
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('rol.edit',{rol: this.model.get('id')}) ));
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        }
    });
})(jQuery, this, this.document);

/**
* Class RoleListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.RoleListView = Backbone.View.extend({

        el: '#role-content',
        template: _.template( ($('#role-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-role-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$roleListSearchTable   = this.$('#role-list-search-table');
            this.$searchNombre          = this.$('#title');
            this.$searchState           = this.$('#codigo_estado');
            this.$formFilters           = this.$('#form-role-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.roleListSearchTable = this.$roleListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('rol.index') ),
                    data: function( data ) {
                        data.title   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'title', name: 'title' },
                    { data: 'type', name: 'type' },
                    { data: 'description', name: 'description' },
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull(Route.route('rol.edit', {rol: full.id}) ) + '" title="Ver rol" style="color:#3FC1A5">'+full.title+'</a>';
                        }
                    },
                    {
                        targets: 3,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.roleListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.$searchState.val('');

            this.roleListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.roleModel = new app.RoleModel();
            this.listenToOnce( this.roleModel, 'request', this.loadSpinner );

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                role_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'id': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        role_name: role_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.roleModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.roleListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class UserRolItemView extends of Backbone View
* @author TuProyecto || Desarrolladora : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.UserRolItemView = Backbone.View.extend({
        tagName: 'li',
        className: 'tp_list-content',
        template: _.template( ($('#user-role-list-tpl').html() || '') ),
        events: {
            // 'submit #form-add-themes-course' : 'onAddTheme',
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );
            return this;
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.validateForm == 'function' ){
                window.initComponent.validateForm();
            }

            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            //
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$wrapperThemes );
        },


        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        /**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {

			// reset inputs
            $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio').val('').removeAttr();

			this.ready();
		}
   });

})(jQuery, this, this.document);

/**
* Class UserRoleListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.UserRoleListView = Backbone.View.extend({
        templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
			dataFilter: {},
            role: ''
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            var _this = this;

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){

                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // initialize reference to elements
            this.$postsWrap = this.$('#list-content-article');
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$noResults = this.$('#article-list > .no-results-filter');

            // Events Listeners
			this.listenTo( this.collection, 'add', this.addOne );
			this.listenTo( this.collection, 'reset', this.addAll );
			this.listenTo( this.collection, 'reset', this.render );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
        },

        render: function () {
            var _this = this;

            // set paginations
			this.$wrapPagination.each(function(index, el) {

				var pagination = new app.Paginator({
					className: 'right pagination tablet-text-right',
					collection: _this.collection,
					parameters: {
						'data': _this.parameters
					}
				});

				$(el).html( pagination.render().el );

			}.bind(this));
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }
        },

        /**
		* Render view comment by model
		* @param Object userRole Model instance
		*/
		addOne: function (userRole) {

		    var view = new app.UserRolItemView({
				model: userRole,
				parameters: {
					dataFilter: this.parameters.dataFilter
				}
			});

			this.$postsWrap.append( view.render().el );

            if( (this.collection.indexOf(userRole) + 1) >= this.collection.length ) {
                this.ready();
            }
		},

		/**
		* Render all view Course of the collection
		*/
		addAll: function () {
            if(!this.collection.length) {
                this.$noResults.show();
                window.Misc.removeSpinner({'wrap': this.$postsWrap});
            }else {
                this.$noResults.hide();
            }

			this.$postsWrap.html('');
			this.collection.forEach( this.addOne, this );
		},

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {

			window.Misc.setSpinner( this.$postsWrap );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {

			window.Misc.removeSpinner({
				'wrap': this.$el,
				'direct': false
			});

			window.Misc.removeSpinner({'wrap': this.$postsWrap})

			// set result count
			this.resultCount(this.collection.state);
		},

		/**
		* set result count
		* @param Object states
		*/
		resultCount: function (states) {
            var fromResult = 0,
                toResult = 0;

			if( !(this.collection instanceof Backbone.PageableCollection) ){
                return;
            }

            if(this.collection.state.totalPages){
                fromResult = this.collection.state.currentPage <= this.collection.state.firstPage ? 1 : (this.collection.state.currentPage * this.collection.state.pageSize) + 1;
            }

			toResult = (this.collection.state.firstPage ? this.collection.state.currentPage : this.collection.state.currentPage + 1) * this.collection.state.pageSize;

			this.$('.wrap-result-count').html(this.templateResultCount({
				'from': fromResult,
				'to': toResult > this.collection.state.totalRecords ? this.collection.state.totalRecords : toResult,
				'totalRecords': this.collection.state.totalRecords
			}));
		},

		/**
		* change order by
		*/
		onOrdering: function (e) {
			var orderBy = $(e.target).find('option:selected').val();
			// filter new data
			this.trigger('getdata', {
				orderBy: orderBy
			});
		}
    });

})(jQuery, this, this.document);

/**
* Class OccupationCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.OccupationCreateEditView = Backbone.View.extend({
        el: '#occupation-content',
        events: {
            'submit #form-occupation': 'addProfession'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            // Reference to elements
            this.$formCreate = this.$('#form-occupation');
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$('#section-content') );
        },

        /**
        * Add new occupation
        */
        addProfession: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true, patch:true} );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$('#section-content'),
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('usuario.ocupacion.edit',{ocupacion: this.model.get('codigo_ocupacion_persona')}) ));
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        }
    });
})(jQuery, this, this.document);

/**
* Class OccupationsListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.OccupationsListView = Backbone.View.extend({

        el: '#occupation-content',
        template: _.template( ($('#occupation-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-occupation-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$searchState   = this.$('#codigo_estado');
            this.$formFilters   = this.$('#form-occupation-filter');
            this.$searchNombre  = this.$('#nombre_ocupacion_persona');
            this.$occupationListSearchTable = this.$('#occupation-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {
            var _this = this;
            this.occupationListSearchTable = this.$occupationListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('usuario.ocupacion.index') ),
                    data: function( data ) {
                        data.nombre_ocupacion_persona   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombre_ocupacion_persona', name: 'nombre_ocupacion_persona' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull(Route.route('usuario.ocupacion.edit', {ocupacion: full.codigo_ocupacion_persona}) ) + '" title="Ver ocupación" style="color:#3FC1A5">'+full.nombre_ocupacion_persona+'</a>';
                        }
                    },
                    {
                        targets: 1,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.occupationListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.$searchState.val('');

            this.occupationListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.occupationModel = new app.OccupationModel();
            this.listenToOnce( this.occupationModel, 'request', this.loadSpinner );

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                occupation_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'codigo_ocupacion_persona': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        occupation_name: occupation_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.occupationModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.occupationListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class ProfessionCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProfessionCreateEditView = Backbone.View.extend({
        el: '#profession-content',
        events: {
            'submit #form-profession': 'addProfession'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            // Reference to elements
            this.$formCreate = this.$('#form-profession');
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$('#section-content') );
        },

        /**
        * Add new profession
        */
        addProfession: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, {wait: true, patch:true} );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$('#section-content'),
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('usuario.profesion.edit',{profesion: this.model.get('codigo_profesion_persona')}) ));
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        }
    });
})(jQuery, this, this.document);

/**
* Class ProfessionsListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProfessionsListView = Backbone.View.extend({

        el: '#profession-content',
        template: _.template( ($('#profession-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-profession-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$searchState   = this.$('#codigo_estado');
            this.$formFilters   = this.$('#form-profession-filter');
            this.$searchNombre  = this.$('#nombnre_profesion_persona');
            this.$professionListSearchTable = this.$('#profession-list-search-table');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {
            var _this = this;
            this.professionListSearchTable = this.$professionListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('usuario.profesion.index') ),
                    data: function( data ) {
                        data.nombnre_profesion_persona   = _this.$searchNombre.val();
                        data.codigo_estado  = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'nombnre_profesion_persona', name: 'nombnre_profesion_persona' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull(Route.route('usuario.profesion.edit', {profesion: full.codigo_profesion_persona}) ) + '" title="Ver profesión" style="color:#3FC1A5">'+full.nombnre_profesion_persona+'</a>';
                        }
                    },
                    {
                        targets: 1,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full} )
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.professionListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.$searchState.val('');

            this.professionListSearchTable.ajax.reload();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.professionModel = new app.ProfessionModel();
            this.listenToOnce( this.professionModel, 'request', this.loadSpinner );

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                profession_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'codigo_profesion_persona': $(e.currentTarget).data('id'),
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        profession_name: profession_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.professionModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    text = listError;
                                }

                                var config = {
                                    'text': text,
                                    'type': type
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.professionListSearchTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        }
    });

})(jQuery, this, this.document);

/**
* Class UserDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.UserDetailView = Backbone.View.extend({

        el: '#user-content',
        templateMultiSelect: _.template( ($('#multiselect-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            userCode: ''
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            if( _.isObject(opts) && opts.parameters ) {
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            //Init Attribute
            var _this = this;

            // Events Listener
            this.listenTo( this.collection, 'reset', this.render );
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = {};
            attributes.codigo_usuario = this.parameters['userCode'];
            attributes.roles = this.collection.toJSON();

            this.$('#multiple-select').html( this.templateMultiSelect( attributes ) );

            // overwrite model id attribute
            this.referenceViews();
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.multiselectTrigger == 'function' ){
                window.initComponent.multiselectTrigger();
            }
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            var _this = this;

        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        }
   });

})(jQuery, this, this.document);

/**
 * Created by root on 14/03/17.
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.UserListView = Backbone.View.extend({

        el: '#user-content',
        template: _.template( ($('#user-list-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport',
            'click .active-product': 'onConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$userListSearchTable   = this.$('#user-list-search-table');
            this.$searchNombre          = this.$('#nombre_usuario');
            this.$searchNickname        = this.$('#nickname_usuario');
            this.$searchEmail           = this.$('#correo_electronico');
            this.$searchCity            = this.$('#codigo_ciudad');
            this.$formFilters           = this.$('#form-user-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.userListSearchTable = this.$userListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('usuario.index') ),
                    data: function( data ) {
                        data.nombre_usuario   = _this.$searchNombre.val();
                        data.nickname_usuario   = _this.$searchNickname.val();
                        data.correo_electronico = _this.$searchEmail.val();
                        data.nombre_ciudad = _this.$searchCity.val();
                    }
                },
                columns: [
                    { data: 'nombre_usuario',           name: 'nombre_usuario'           },
                    { data: 'nickname_usuario',         name: 'nickname_usuario'         },
                    { data: 'correo_electronico',       name: 'correo_electronico'       },
                    { data: 'fecha_nacimiento_usuario', name: 'fecha_nacimiento_usuario' },
                    { data: 'ciudad',                   name: 'ciudad'                   },
                    { data: 'fecha_aceptacion_terminos',name: 'fecha_aceptacion_terminos'},
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull( Route.route('usuario.show', {usuario: full.codigo_usuario})) + '" title="Ver usuario" style="color:#3FC1A5">' + full.nombre_usuario + '</a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });
        },

        search: function(e) {
            e.preventDefault();
            this.userListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.$searchEmail.val('');
            this.$searchNickname.val('');
            this.$searchCity.select2('val', '');

            this.userListSearchTable.ajax.reload();
        },

        /**
         * on filter export
         */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'usuario.exportar', data) ) );
        }

    });

})(jQuery, this, this.document);

/**
* Class EditSaleAgreementView extends of Backbone View
* @author TuProyecto || Desarrollador : @danielortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.EditSaleAgreementView = Backbone.View.extend({

		el: '#wrapper-render-agreement',
		template: _.template( ($('#marketplace-agreement-edit-tpl').html() || '') ),
		templateActionsBtn: _.template( ($('#btn-actions-agreement-purchase-tpl').html() || '') ),
		events: {
			'click #add-agreement-activity': 'onAddActivity',
            'click #add-agreement-deliverable': 'onAddDeliverable',
			'click #add-agreement-adviser': 'onAddAdviser',
			'click #add-agreement-businessman': 'onAddMember',
			'click #enviar-revision': 'onSendReviewAgreement',
			'click #confirmar': 'onConfirmAgreement',
            'change #descripcionagreement': 'onChangeField',
            'change #resultadosagreement': 'onChangeField'
        },
        parameters: {
           sale: null,
           tab: ''
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
        	_.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extend parameters
            if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            //Init attributes
            this.activitiesList = new ( Backbone.Collection.extend({
                url : window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.actividad.index')),
            	model: Backbone.Model.extend({ idAttribute: 'codigo_actividad_acuerdo', urlRoot: window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.actividad.index')) })
            }) );

            this.deliverablesList = new ( Backbone.Collection.extend({
                url : window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.entregable.index')),
            	model: Backbone.Model.extend({ idAttribute: 'codigo_entregable_acuerdo', urlRoot: window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.entregable.index'))})
            }) );

            this.advisorsList = new ( Backbone.Collection.extend({
                url : window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.usuario.index')),
                model: Backbone.Model.extend({ idAttribute: 'codigo_usuario_acuerdo', urlRoot: window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.usuario.index'))})
            }) );

            this.businessmansList = new ( Backbone.Collection.extend({
                url : window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.businessman.index')),
                model: Backbone.Model.extend({ idAttribute: 'codigo_usuario_empresario', urlRoot: window.Misc.urlFull( Route.route('marketplace.transacciones.acuerdo.empresario.index'))})
            }) );

            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 20000,
                'speedOpen': 500,
                'speedClose': 500
            };

            //Init Attribute
            this.discussionList = new app.DiscussionSaleAgreementList();

            var _this = this;
			this.render = _.wrap(this.render, function(render) {

				_this.trigger('beforeRender');

				render();

				_this.trigger('afterRender');

				return _this;
			});

            // Events Listener
            this.listenTo( this.model, 'change:codigo_acuerdo_compra', this.render );
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
            this.listenTo( this.activitiesList, 'add', this.addOneActivity );
            this.listenTo( this.deliverablesList, 'add', this.addOneDeliverable );
            this.listenTo( this.advisorsList, 'add', this.addOneAdviser );
            this.listenTo( this.businessmansList, 'add', this.addOneMember );

            // Events customize
            this.on( 'beforeRender', this.beforeRender );
			this.on( 'afterRender', this.afterRender );
        },

        /**
		* view render
        */
        render: function () {
            // render
        	var attributes = this.model.toJSON();
            this.$el.html( this.template(attributes) );

        	// Reference to elements
        	this.$formCreate = this.$('#form-edit-sale-agreement');
        	this.$wrapperActivities = this.$('#sale-agreement-activities');
        	this.$wrapperDeliverables = this.$('#sale-agreement-deliverables');
            this.$wrapperAdvisors = this.$('#sale-agreement-advisors');
            this.$wrapperBusinessman = this.$('#sale-agreement-businessman');
            this.$actionsBtnWrap = this.$('#btn-actions-agreement-purchase');

            // render actions buttons
            this.renderActionsBtn();

        	// fill carts of sale agreement
        	if( this.model.hasChanged('actividad_acuerdo') || this.model.hasChanged('asesor_acuerdo') || this.model.hasChanged('entregable_acuerdo') || this.model.hasChanged('empresario_acuerdo') ){
                this.fillCarts();
            }

        	return this;
        },

        /**
        * render actions buttons
        */
        renderActionsBtn: function() {
            var attributes = this.model.toJSON();
        	attributes['tab'] = this.parameters.tab;

            this.$actionsBtnWrap.html( this.templateActionsBtn(attributes) );
        },

        /**
		* fill sale agreement carts
        */
        fillCarts: function () {
        	this.activitiesList.reset({silent:true});
        	this.deliverablesList.reset({silent:true});
            this.advisorsList.reset({silent:true});
            this.businessmansList.reset({silent:true});

        	this.activitiesList.set( this.model.get('actividad_acuerdo') );
        	this.deliverablesList.set( this.model.get('entregable_acuerdo') );
            this.advisorsList.set( this.model.get('asesor_acuerdo') );
            this.businessmansList.set( this.model.get('empresario_acuerdo') );
        },

        /**
		* Fires before of run render function
		*/
		beforeRender: function() {
			//
		},

		/**
		* Fires after of run render function
		*/
		afterRender: function() {
			this.ready();
		},

		/**
		* fires libraries js
		*/
		ready: function () {

			var _this = this;

			// reload plugins
			if( typeof window.initComponent.datepickerTrigger == 'function' && _.has($.fn, 'daterangepicker') )
				window.initComponent.datepickerTrigger();

            this.$(':input[data-inputmask]').inputmask();
		},

		/**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$formCreate );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp ) {
            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
							(resp.message !== undefined ? resp.message : '')
							: resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var config = {
                'text': text,
                'type': type
            };
            _.extend( this.configAlert, config );

            if(resp.success !== undefined) {
                if( resp.success ) {
                    if(resp.message) {
                        window.Misc.showAlertBox( this.configAlert );
                    }

                    this.fillCarts();
                }else {
                    window.Misc.showAlertBox( this.configAlert );
                }
            }

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$formCreate,
                'direct': false
            });
        },

		/**
		* add one activity
		* @param Object activity model
		*/
		addOneActivity: function (activity) {
            var parameters = _.extend({ parentview: this}, this.parameters);
			var view = new app.SaleAgreementCarView({
				model: activity,
				parameters: parameters
			});

			this.$wrapperActivities.append( view.render().el );
		},

		/**
		* add new development activity
		*/
		onAddActivity: function (e) {
			e.preventDefault();

			var data = window.Misc.formToJson(this.$formCreate),
				newData = _.pick(data, 'desc_actividad_acuerdo', 'sesiones_presencial', 'sesiones_virtual', 'resp_actividad_acuerdo', 'fecha_inicial_actividad_acuerdo', 'fecha_final_actividad_acuerdo', 'sesiones_presencial_horas', 'sesiones_virtual_horas');

			// add responsible
			newData[data['resp_actividad_acuerdo']] = true;
			newData['codigo_acuerdo_compra'] = this.model.get('codigo_acuerdo_compra');

            if(newData.sesiones_presencial == 0 && newData.sesiones_virtual == 0){
                var config = {
                    'text': 'Debes seleccionar al menos una sesión virtual o una sesión presencial',
                    'type': 'alert'
                };
                _.extend( this.configAlert, config );
                window.Misc.showAlertBox( config );
                return ;
            }else {

                if(newData.sesiones_presencial > 0 && newData.sesiones_presencial_horas == 0 ){
                    var config = {
                        'text': 'Debes seleccionar al menos una hora para la sesión presencial',
                        'type': 'alert'
                    };
                    _.extend( this.configAlert, config );
                    window.Misc.showAlertBox( config );
                    return ;
                }

                if(newData.sesiones_virtual > 0 && newData.sesiones_virtual_horas == 0 ){
                    var config = {
                        'text': 'Debes seleccionar al menos una hora para la sesión virtual',
                        'type': 'alert'
                    };
                    _.extend( this.configAlert, config );
                    window.Misc.showAlertBox( config );
                    return ;
                }
            }

			// validate fieldset inputs
			if( this.validateFields($('#fields_agreement_activities').data('parsley-group')) ) {

                this.activitiesList.create(newData, {wait:true, success: function(model, resp, opts){
                    var type = resp.success ? 'success' : 'alert',
                    text = resp.success ?
                            (resp.message !== undefined ? resp.message : '')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ) {
                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    };
                    _.extend( this.configAlert, config );

                    if(resp.success) {
                        // reset fieldset inputs
                        this.resetFields( this.$formCreate.find('[name="fields_agreement_activities"]') );

                        // Render actions buttons
                        this.model.set('codigo_estado', resp.codigo_estado_acuerdo, {silent: true});
                        this.renderActionsBtn();
                    }

                    window.Misc.showAlertBox( this.configAlert );
                }.bind(this)});
            }
		},

		/**
		* add one deliverable
		* @param Object deliverable model
		*/
		addOneDeliverable: function (deliverable) {

            var parameters = _.extend({ template: 'templateDeliverable' }, this.parameters);
            parameters.parentview = this;

			var view = new app.SaleAgreementCarView({
				model: deliverable,
				parameters: parameters
			});

			this.$wrapperDeliverables.append( view.render().el );
        },

		/**
		* add new development deliverable
		*/
		onAddDeliverable: function (e) {
            e.preventDefault();

			var data = _.pick(window.Misc.formToJson(this.$formCreate), 'descripcion_entregable');
            data.codigo_acuerdo_compra = this.model.get('codigo_acuerdo_compra');

			// validate fieldset inputs
			if( this.validateFields($('#fields_agreement_deliverables').data('parsley-group')) ) {
                this.deliverablesList.create(data, {wait:true, success: function(model, resp, opts){
                    var type = resp.success ? 'success' : 'alert',
                    text = resp.success ?
                            (resp.message !== undefined ? resp.message : '')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ) {
                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    };
                    _.extend( this.configAlert, config );

                    if(resp.success) {
                        // reset fieldset inputs
                        this.resetFields( this.$formCreate.find('[name="fields_agreement_deliverables"]') );

                        // Render actions buttons
                        this.model.set('codigo_estado', resp.codigo_estado_acuerdo, {silent: true});
                        this.renderActionsBtn();
                    }

                    window.Misc.showAlertBox( this.configAlert );
                }.bind(this)});
            }
		},

        /**
        * add one adviser
        * @param Object advider model
        */
        addOneAdviser: function (adviser) {
            var parameters = _.extend({ template: 'templateAdviser' }, this.parameters);
            parameters.parentview = this;
            parameters.codigo_usuario_entidad = this.model.get('codigo_usuario_entidad');

            var view = new app.SaleAgreementCarView({
                model: adviser,
                parameters: parameters
            });

            this.$wrapperAdvisors.append( view.render().el );
        },

        /**
        * add new development adviser
        */
        onAddAdviser: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson(this.$formCreate);
            data.codigo_acuerdo_compra = this.model.get('codigo_acuerdo_compra');

            // validate fieldset inputs
            if( this.validateFields($('#fields_agreement_advisors').data('parsley-group')) ) {
                this.advisorsList.create(data, {wait:true, success: function(model, resp, opts){
                    var type = resp.success ? 'success' : 'alert',
                    text = resp.success ?
                            (resp.message !== undefined ? resp.message : '')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ) {
                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    };
                    _.extend( this.configAlert, config );

                    if(resp.success) {
                        // Render actions buttons
                        this.model.set('codigo_estado', resp.codigo_estado_acuerdo, {silent: true});
                        this.renderActionsBtn();
                    }

                    window.Misc.showAlertBox( this.configAlert );
                }.bind(this)});
            }
        },

        /**
        * add one businessman
        * @param Object businessman model
        */
        addOneMember: function (adviser) {
            var parameters = _.extend({ template: 'templateMember' }, this.parameters);
            parameters.parentview = this;

            var view = new app.SaleAgreementCarView({
                model: adviser,
                parameters: parameters
            });

            this.$wrapperBusinessman.append( view.render().el );
        },

        /**
        * add new development businessman
        */
        onAddMember: function (e) {
            e.preventDefault();

            var data = _.pick(window.Misc.formToJson(this.$formCreate), 'nombre_usuario_empresario', 'cargo_usuario_empresario', 'correo_usuario_empresario');
            data.codigo_acuerdo_compra = this.model.get('codigo_acuerdo_compra');

            // validate fieldset inputs
            if( this.validateFields($('#fields_agreement_businessman').data('parsley-group')) ) {
                this.businessmansList.create(data, {wait:true, success: function(model, resp, opts){
                    var type = resp.success ? 'success' : 'alert',
                    text = resp.success ?
                            (resp.message !== undefined ? resp.message : '')
                            : resp.errors;

                    if( _.isObject( resp.errors ) ) {
                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                             listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    };
                    _.extend( this.configAlert, config );

                    if(resp.success) {
                        // reset fieldset inputs
                        this.resetFields( this.$formCreate.find('[name="fields_agreement_businessman"]') );

                        // Render actions buttons
                        this.model.set('codigo_estado', resp.codigo_estado_acuerdo, {silent: true});
                        this.renderActionsBtn();
                    }

                    window.Misc.showAlertBox( this.configAlert );
                }.bind(this)});
            }
        },

		/**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
            $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio').val('');

			this.ready();
		},

		/**
		* @param fieldSet String|Element
		* @param e Event|Object with property type
		*/
		validateFields: function (groupValid) {
            this.$formCreate.parsley().validate({group: groupValid, force: true });
			return this.$formCreate.parsley().isValid({group: groupValid, force: true });
		},

        /**
        * confirm agreement
        */
        onConfirmAgreement: function (e) {
            e.preventDefault();
            var _this = this;

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: _.template($("#confirm-agreement-confirm-tpl").html() || ""),
                    titleConfirm: "Confirmar acuerdo de negociación",
                    onConfirm: function () {
                        var data = window.Misc.formToJson(_this.$formCreate);
                        data.action = 'confirmed';

                        _this.model.save(data, {patch: true, wait:true});
                    }
                }
            });

            this.acceptConfirm.render();
        },

		/**
		* send review agreement
		*/
		onSendReviewAgreement: function (e) {
			e.preventDefault();
            var _this = this;

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: _.template($("#send-review-agreement-confirm-tpl").html() || ""),
                    titleConfirm: "Enviar acuerdo de negociación a revisión",
                    onConfirm: function () {

                        var data = window.Misc.formToJson(_this.$formCreate),
            				storeData = _.pick(data, '_token');

                        storeData.action = 'return-to-review';
                        _this.model.save(storeData, {patch: true, wait:true });
                    }
                }
            });

            this.acceptConfirm.render();
		},

        /**
        * change states cars
        */
        changeStateCars: function(model, statePurchase, opts) {

            if( model.collection === this.activitiesList ) {
                this.model.set({
                    'codigo_estado': statePurchase,
                    'actividad_acuerdo': model.collection.toJSON()
                });
            }
            if( model.collection === this.deliverablesList ) {
                this.model.set({
                    'codigo_estado': statePurchase,
                    'entregable_acuerdo': model.collection.toJSON()
                });
            }
            if( model.collection === this.advisorsList ) {
                this.model.set({
                    'codigo_estado': statePurchase,
                    'asesor_acuerdo': model.collection.toJSON()
                });
            }
            if( model.collection === this.businessmansList ) {
                this.model.set({
                    'codigo_estado': statePurchase,
                    'empresario_acuerdo': model.collection.toJSON()
                });
            }
        },

        /**
        * change text fields
        */
        onChangeField: function(e) {
            e.preventDefault();
            var attributes = this.model.toJSON();
            attributes['tab'] = this.parameters.tab;

            var data = window.Misc.formToJson(this.$formCreate), storeData = _.pick(data, 'alcance_acuerdo_compra', 'resultados_acuerdo_compra', '_token');

            if( $.trim(data['alcance_acuerdo_compra']) === this.model.get('alcance_acuerdo_compra') && $.trim(data['resultados_acuerdo_compra']) === this.model.get('resultados_acuerdo_compra') ) {
                return;
            }

            storeData.action = 'required-return-to-review';
            this.model.save(storeData, {patch: true, wait:true});
        },

        /**
        * submit new discussion
        */
        onSubmitDiscussion: function(e){
            e.preventDefault();

            var data = window.Misc.formToJson(this.$formDiscussion);
        }
	});

})(jQuery, this, this.document)

/**
* Class SaleAgreementCarView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

	app.SaleAgreementCarView = Backbone.View.extend({

		tagName: 'tr',
		templateActivity: _.template( ($('#item-agreement-sale-activity-tpl').html() || '') ),
		templateDeliverable: _.template( ($('#item-agreement-sale-deliverable-tpl').html() || '') ),
        templateAdviser: _.template( ($('#item-agreement-sale-adviser-tpl').html() || '') ),
        templateMember: _.template( ($('#item-agreement-sale-businessman-tpl').html() || '') ),
		events: {
			'click .remove-item-agreement'   : 'onRemove'
		},
		parameters: {
		   tab: '',
           parentview: null,
		   template: 'templateActivity'
		},

		/**
		* Constructor Method
		*/
		initialize : function(opts) {

			// extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters))
				this.parameters = $.extend({}, this.parameters, opts.parameters);

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
		},

		// view render
		render : function () {
            var _this = this,
                attributes = this.model.toJSON();

			attributes['tab'] = this.parameters.tab;
            attributes.codigo_usuario_entidad = this.parameters.codigo_usuario_entidad;

			this.$el.html( this[this.parameters.template](attributes) );

            // instance editing view
            this.editingView = new app.EditingView({
                el: this.el,
                model: this.model,
                parameters: {
                    callback: function( resp ) {
                        if(resp.success) {
                            // Render actions buttons
                            _this.parameters.parentview.model.set('codigo_estado', resp.codigo_estado_acuerdo, {silent: true});
                            _this.parameters.parentview.renderActionsBtn();
                        }
                    }
                }
            });

			return this;
		},

        /**
        * Remove item Agreement
        */
		onRemove: function (e) {
			e.preventDefault();

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model,
                parameters: {
                    template: _.template($("#remove-item-agreement-confirm-tpl").html() || ""),
                    titleConfirm: "Eliminar item de acuerdo",
                    callBack: function(stateResp, resp) {
                        // if response is success
                        if(stateResp) {
                            // Remove item
                            this.$el.fadeOut('fast', function() {
                               this.remove();
                            }.bind(this));

                            // Render actions buttons
                            this.parameters.parentview.model.set('codigo_estado', resp.codigo_estado_acuerdo, {silent: true});
                            this.parameters.parentview.renderActionsBtn();

                            // Show alert
                            window.Misc.showAlertBox({
                                text: resp.message,
                                type: 'success',
                                closeTime: 5000
                            });
                        }
                    }.bind(this)
                }
            });
            this.acceptConfirm.render();
		}
	});

})(jQuery, this, this.document);

/**
* Class AppRouter of Backbone Router
* @author TuProyecto || @dropecamargo
* @link http://tuproyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AppRouter = new( Backbone.Router.extend({
        routes : {
            'login': 'getLogin',
            'menu(/)': 'getMenuMain',
            'convocatoria(/)': 'getProgramMain',
            'convocatoria/create': 'getProgramCreate',
            'convocatoria/:convocatoria/edit': 'getProgramEdit',
            'convocatoria/categoria(/)': 'getCategoryProgramMain',
            'convocatoria/categoria/create': 'getCategoryProgramCreate',
            'convocatoria/categoria/:categoria/edit': 'getCategoryProgramEdit',
            'convocatoria/:convocatoria(?*queryString)': 'getProgram',
            'convocatoria/fase/documentador/:documentador': 'getDocumenter',
            'convocatoria/fase/compromiso/:compromiso': 'getCommitment',
            'contenido': 'getArticleMain',
            'contenido/create': 'getArticleCreate',
            'contenido/:article/edit': 'getArticleCreate',
            'curso(/)': 'getCourseMain',
            'curso/create': 'getCourseCreate',
            'curso/:course/edit': 'getCourseEdit',
            'evaluacion(/)': 'getEvaluationMain',
            'evaluacion/asignacion': 'getAssignmentMain',
            'evaluacion/asignacion/:asignacion': 'getAssignment',
            'evaluacion/:evaluacion(?*queryString)': 'getEvaluation',
            'marketplace(/)': 'getProductMain',
            'marketplace/transacciones(/)': 'getTransactionsMain',
            'marketplace/transacciones/acuerdo/:acuerdo': 'getAgreement',
            'marketplace/transacciones/evaluacion/:compra': 'getMarketplaceEvaluation',
            'marketplace/vouchers(/)': 'getMarketplaceVouchers',
            'marketplace/vouchers/:vouchers': 'getMarketplaceVoucher',
            'marketplace/asignaciones(/)': 'getMarketplaceAssignmentsMain',
            'marketplace/asignaciones/:assignment': 'getMarketplaceAssignment',
            'usuario/profesion(/)' : 'getProfessionMain',
            'usuario/profesion/create': 'getProfessionCreate',
            'usuario/profesion/:profesion/edit': 'getProfessionEdit',
            'usuario/ocupacion(/)' : 'getOccupationMain',
            'usuario/ocupacion/create': 'getOccupationCreate',
            'usuario/ocupacion/:ocupacion/edit': 'getOccupationEdit',
            'usuario(/)' : 'getUserMain',
            'usuario/:usuario': 'getUserDetail',
            'rol(/)' : 'getRoleMain',
            'rol/create': 'getRoleCreate',
            'rol/:rol/edit': 'getRoleEdit',
            'comunidad/canal(/)' : 'getChannelMain',
            'comunidad/canal/create': 'getChannelCreate',
            'comunidad/canal/:canal/edit(?*queryString)': 'getChannelEdit',
            'comunidad/categoria(/)' : 'getCategoryMain',
            'comunidad/categoria/create': 'getCategoryCreate',
            'comunidad/categoria/:categoria/edit': 'getCategoryEdit',
            'mentoria/mentores(/)' : 'getMentorsMain',
            'mentoria(/)' : 'getMentorMain',
            'mentoria/:mentoria': 'getMentor',
            'formulario(/)' : 'getFormMain',
            'formulario/create': 'getFormCreate',
            'formulario/:formulario/edit': 'getFormEdit',
            'formulario/:formulario': 'getForm',
            'notificacion/output(/)' : 'getNotificationOutput',
            'evento(/)' : 'getEventMain',
            'evento/create': 'getEventCreate',
            'evento/:evento/edit': 'getEventEdit',
            'entidad(/)' : 'getProjectMain',
            'entidad/etapa(/)' : 'getProjectStagesMain',
            'entidad/etapa/create': 'getProjectStageCreate',
            'entidad/etapa/:etapa/edit': 'getProjectStageEdit',
            'entidad/industria(/)' : 'getIndustryMain',
            'entidad/industria/create': 'getIndustryCreate',
            'entidad/industria/:industria/edit': 'getIndustryEdit',
            'foro/categoria(/)' : 'getForoCategoryMain'
        },

        /**
        * Constructor Method
        */
        initialize : function ( opts ){
            // Initialize resources
            this.globalView = new app.GlobalView();

            // Initialize resource view
            this.searchUserView = new app.ComponentSearchUserView();

            // Roles user Resources
            this.rolesUserList = new app.RolesUserList();

            // Users role Resources
            this.usersRoleList = new app.UsersRoleList();

            // Users channel Resources
            this.channelUsersList = new app.UsersChannelList();

            // Module Permissions Resources
            this.modulePermissionModel = new app.ModulePermissionModel();

            // Program Resources
            this.programList = new app.ProgramList();

            // Program phases
            this.programPhasesList = new app.ProgramPhasesList();

            // Course Resources
            this.courseList = new app.CourseList();

            // Course Themes Resources
            this.courseThemesList = new app.CourseThemeList();

            // Evaluation Resources
            this.evaluationList = new app.EvaluationList();

            // Voucher resources
            this.marketplaceVouchersView = new app.MarketplaceVouchersView();

            // Marketplace resources
            this.marketplaceAssignmentsView = new app.MarketplaceAssignmentsView();
        },

        /**
        * Start Backbone history
        */
        start: function () {
            var config = { pushState: true };

            if( document.domain.search("localhost|192.168.0.3") != '-1')
                config.root = '/administrator/public/';

            Backbone.history.start( config );
        },

        /**
        * Parse queryString to object
        */
        parseQueryString : function(queryString) {
            var params = {};
            if(queryString) {
                _.each(
                    _.map(decodeURI(queryString).split(/&/g),function(el,i){
                        var aux = el.split('='), o = {};
                        if(aux.length >= 1){
                            var val = undefined;
                            if(aux.length == 2)
                                val = aux[1];
                            o[aux[0]] = val;
                        }
                        return o;
                    }),
                    function(o){
                        _.extend(params,o);
                    }
                );
            }
            return params;
        },

        /**
        * get menu for institution
        */
        getLogin : function() {
            /*Menu Resources*/
            this.loginView = new app.LoginView();
        },

        /**
        * get menu for institution
        */
        getMenuMain : function() {
            /*Menu Resources*/
            this.baseMenuView = new app.BaseMenuView();
            this.baseMenuView.render();
        },

        /**
        * show view in DetailDocumenter
        * @param String show
        */
        getDocumenter: function (documenter) {
            var parameters = {
                dataFilter: {}
            };

            this.documenterModel = new app.DocumenterModel();
            this.documenterModel.idAttribute = 'codigo_registro_fase_usuario';
            this.documenterModel.set( {'codigo_registro_fase_usuario': documenter}, {'silent':true} );

            if ( this.programDocumenterView instanceof Backbone.View ){
                this.programDocumenterView.stopListening();
                this.programDocumenterView.undelegateEvents();
            }

            this.programDocumenterView = new app.ProgramDocumenterView({ model: this.documenterModel, parameters: parameters });
            this.documenterModel.fetch();
        },

        /**
        * get program for institution
        */
        getProgramMain : function() {

            if ( this.programListView instanceof Backbone.View ){
                this.programListView.stopListening();
                this.programListView.undelegateEvents();
            }

            this.programListView = new app.ProgramListView( {
                collection: this.programList
            } );

            this.programListView.render();

            // Render list program
            this.programListView.trigger('getdata');
        },

        getProgramCreate: function() {
            this.programModel = new app.ProgramModel();

            if( this.programCreateEditView instanceof Backbone.View ) {
                this.programCreateEditView.stopListening;
                this.programCreateEditView.undelegateEvents;
            }

            // Render create view program
            this.programCreateEditView = new app.ProgramCreateEditView({
                model: this.programModel,
                parameters: {
                    codigo_convocatoria: ''
                }
            });

            this.programCreateEditView.render();

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "descripcion_convocatoria"
            }, null), document.getElementById('description-program-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "terminos_convocatoria",
                requiredField: true
            }, null), document.getElementById('terms-program-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "contenido_aceptacion_terminos",
                requiredField: true
            }, null), document.getElementById('content-acceptance-terms-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "politicas_convocatoria",
                requiredField: true
            }, null), document.getElementById('policies-program-editor'));
        },

        getProgramEdit: function(program) {

            this.programModel = new app.ProgramModel();
            this.programModel.set( {'codigo_convocatoria': program}, {'silent':true} );

            if( this.programCreateEditView instanceof Backbone.View ) {
                this.programCreateEditView.stopListening;
                this.programCreateEditView.undelegateEvents;
            }

            // Render create view program
            this.programCreateEditView = new app.ProgramCreateEditView({
                model: this.programModel,
                collection: this.programPhasesList,
                parameters: {
                    codigo_convocatoria: program
                }
            });

            // Collection fases
            this.programPhasesList.fetch( {data: {program: program}} );

            this.programCreateEditView.render();

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "descripcion_convocatoria"
            }, null), document.getElementById('description-program-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "terminos_convocatoria",
                requiredField: true
            }, null), document.getElementById('terms-program-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "contenido_aceptacion_terminos",
                requiredField: true
            }, null), document.getElementById('content-acceptance-terms-editor'));

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.programModel,
                formCreate: this.programCreateEditView.$formCreate,
                nameField: "politicas_convocatoria",
                requiredField: true
            }, null), document.getElementById('policies-program-editor'));
        },

        /**
        * get program for institution
        */
        getCategoryProgramMain : function() {

            if ( this.CategoryProgramView instanceof Backbone.View ){
                this.CategoryProgramView.stopListening();
                this.CategoryProgramView.undelegateEvents();
            }

            this.CategoryProgramView = new app.CategoriesProgramListView();

            // Render list ProjectStages
            this.CategoryProgramView.render();
        },

        getCategoryProgramCreate: function() {
            this.categoryProgramModel = new app.CategoryProgramModel();

            // Render create view category
            this.categoryProgramCreateEditView = new app.CategoryProgramCreateEditView({
                model: this.categoryProgramModel
            });

            this.categoryProgramCreateEditView.render();
        },

        getCategoryProgramEdit: function(category) {

            this.categoryProgramModel = new app.CategoryProgramModel();
            this.categoryProgramModel.set( {'codigo_categoria_proceso': category}, {'silent':true} );

            // Render list category
            this.categoryProgramCreateEditView = new app.CategoryProgramCreateEditView({
                model: this.categoryProgramModel,
                parameters: {
                    category: category
                }
            });

            // Render list user category
            this.categoryProgramCreateEditView.render();

        },

        /**
        * show view in DetailProgram
        * @param String show
        */
        getProgram: function (program, queryString) {

            var queries = this.parseQueryString(queryString);
            queries.tab || (queries.tab = 'inscritos');

            var parameters = {
                dataFilter: queries
            };

            this.programModel = new app.ProgramModel();
            this.programModel.idAttribute = 'codigo_convocatoria';
            this.programModel.set( {'codigo_convocatoria': program}, {'silent':true} );

            if ( this.programDetailView instanceof Backbone.View ){
                this.programDetailView.stopListening();
                this.programDetailView.undelegateEvents();
            }

            this.programDetailView = new app.ProgramDetailView({ model: this.programModel, parameters: parameters });
            this.programModel.fetch();
        },

        /**
        * get all articles
        */
        getArticleMain: function () {
            // Article Resources
            this.articleList = new app.ArticleList();

            if ( this.articleListView instanceof Backbone.View ){
                this.articleListView.stopListening();
                this.articleListView.undelegateEvents();
            }

            this.articleListView = new app.ArticleListView( {
                collection: this.articleList
            } );

            this.articleListView.render();

            // Render list program
            this.articleListView.trigger('getdata');
        },

        /**
        * article create
        */
        getArticleCreate : function(article) {
            this.articleModel = new app.ArticleModel();
            this.articleModel.set( {'codigo_contenido': article}, {'silent':true} );

            if( this.articleCreateEditView instanceof Backbone.View ) {
                this.articleCreateEditView.stopListening;
                this.articleCreateEditView.undelegateEvents;
            }
            // Render list article
            this.articleCreateEditView = new app.ArticleCreateEditView({
                model: this.articleModel,
                parameters: {
                    codigo_contenido: article
                }
            });
            this.articleCreateEditView.render();

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.articleModel,
                formCreate: this.articleCreateEditView.$formCreate,
                nameField: "texto_contenido"
            }, null), document.getElementById('article-project-editor'));
        },

        /**
        * get all courses
        */
        getCourseMain: function () {

            if ( this.courseListView instanceof Backbone.View ){
                this.courseListView.stopListening();
                this.courseListView.undelegateEvents();
            }

            this.courseListView = new app.CourseListView({
                collection: this.courseList
            });
            this.courseListView.render();

            // Render list program
            this.courseListView.trigger('getdata');
        },

        /**
        * course create
        */
        getCourseCreate : function() {
            this.courseModel = new app.CourseModel();

            // Render create view course
            this.courseCreateEditView = new app.CourseCreateEditView({
                model: this.courseModel,
                parameters: {
                    codigo_curso: ''
                }
            });

            this.courseCreateEditView.render();
        },

        /**
        * course edit
        */
        getCourseEdit : function(course) {
            this.courseModel = new app.CourseModel();
            this.courseModel.set( {'codigo_curso': course}, {'silent':true} );

            // Collection themes
            this.courseThemesList.fetch( {data: {course: course}} );

            // Render list course
            this.courseCreateEditView = new app.CourseCreateEditView({
                model: this.courseModel,
                collection: this.courseThemesList,
                parameters: {
                    codigo_curso: course
                }
            });

            this.courseCreateEditView.render();
        },

        /**
        * get evaluations for institution
        */
        getEvaluationMain : function() {

            if ( this.evaluationListView instanceof Backbone.View ){
                this.evaluationListView.stopListening();
                this.evaluationListView.undelegateEvents();
            }

            this.evaluationListView = new app.EvaluationListView( {parameters:  ''} );

            // Render list evaluation
            this.evaluationListView.render();
        },

        /**
        * show view in DetailEvaluation
        * @param String show
        */
        getEvaluation: function (evaluation, queryString) {

            this.evaluationModel = new app.EvaluationModel();
            this.evaluationModel.idAttribute = 'codigo_evaluacion_emprendimiento';
            this.evaluationModel.set( {'codigo_evaluacion_emprendimiento': evaluation}, {'silent':true} );

            if ( this.evaluationDetailView instanceof Backbone.View ){
                this.evaluationDetailView.stopListening();
                this.evaluationDetailView.undelegateEvents();
            }

            this.evaluationDetailView = new app.EvaluationDetailView({ model: this.evaluationModel, parameters: '' });
            this.evaluationModel.fetch();
        },

        /**
        * show view list Assignment
        * @param String show
        */
        getAssignmentMain: function () {

            if ( this.assignmentListView instanceof Backbone.View ){
                this.assignmentListView.stopListening();
                this.assignmentListView.undelegateEvents();
            }

            this.assignmentListView = new app.AssignmentListView({parameters: '' });
            this.assignmentListView.render();
        },

        /**
        * show view in DetailAssigment
        * @param String show
        */
        getAssignment: function (assignment) {

            this.evaluationAssignmentModel = new app.EvaluationAssignmentModel();
            this.evaluationAssignmentModel.idAttribute = 'codigo_registro_fase_usuario';
            this.evaluationAssignmentModel.set( {'codigo_registro_fase_usuario': assignment}, {'silent':true} );

            if ( this.assignmentDetailView instanceof Backbone.View ){
                this.assignmentDetailView.stopListening();
                this.assignmentDetailView.undelegateEvents();
            }

            this.assignmentDetailView = new app.AssignmentDetailView({
                model: this.evaluationAssignmentModel
            });
            this.evaluationAssignmentModel.fetch();
        },

        /**
        * get product for marketplace
        */
        getProductMain : function() {

            if ( this.MarketplaceListView instanceof Backbone.View ){
                this.MarketplaceListView.stopListening();
                this.MarketplaceListView.undelegateEvents();
            }

            this.MarketplaceListView = new app.MarketplaceListView();

            // Render list product
            this.MarketplaceListView.render();
        },

        /**
        * get Transactions for marketplace
        */
        getTransactionsMain : function() {

            if ( this.marketplaceTransactionListView instanceof Backbone.View ){
                this.marketplaceTransactionListView.stopListening();
                this.marketplaceTransactionListView.undelegateEvents();
            }

            this.marketplaceTransactionListView = new app.MarketplaceTransactionListView( {parameters: ''} );

            // Render list transactions
            this.marketplaceTransactionListView.render();
        },

        /**
        * show view in DetailAgreement
        * @param String show
        */
        getAgreement: function (agreement) {
            var parameters = {
                dataFilter: {}
            };

            this.agreementModel = new app.AgreementModel();
            this.agreementModel.idAttribute = 'codigo_acuerdo_compra';
            this.agreementModel.set( {'codigo_acuerdo_compra': agreement}, {'silent':true} );

            if ( this.agreementView instanceof Backbone.View ){
                this.agreementView.stopListening();
                this.agreementView.undelegateEvents();
            }

            this.agreementView = new app.AgreementView({ model: this.agreementModel, parameters: parameters });
            this.agreementModel.fetch();
        },

        /**
        * show view in Detail Letter of commitment
        * @param String show
        */
        getCommitment: function (commitment) {
            var parameters = {
                dataFilter: {}
            };

            this.commitmentModel = new app.CommitmentModel();
            this.commitmentModel.idAttribute = 'codigo_registro_fase_usuario';
            this.commitmentModel.set( {'codigo_registro_fase_usuario': commitment}, {'silent':true} );

            if ( this.programCommitmentView instanceof Backbone.View ){
                this.programCommitmentView.stopListening();
                this.programCommitmentView.undelegateEvents();
            }

            this.programCommitmentView = new app.ProgramCommitmentView({ model: this.commitmentModel, parameters: parameters });
            this.commitmentModel.fetch();
        },

        /**
         * get User for marketplace
         */
        getUserMain: function(){
            if ( this.userListView instanceof Backbone.View ){
                this.userListView.stopListening();
                this.userListView.undelegateEvents();
            }

            this.userListView = new app.UserListView();

            // Render list user
            this.userListView.render();
        },

        /**
        * show view list roles user
        * @param String show
        */
        getUserDetail: function (user) {
            if ( this.userDetailView instanceof Backbone.View ){
                this.userDetailView.stopListening();
                this.userDetailView.undelegateEvents();
            }

            this.userDetailView = new app.UserDetailView({
                collection: this.rolesUserList,
                parameters: {
                    userCode: user
                }
            });

            this.rolesUserList.fetch( {data: {user: user}, reset:true} );
        },

        /**
         * get Role
         */
        getRoleMain: function(){
            if ( this.roleListView instanceof Backbone.View ){
                this.roleListView.stopListening();
                this.roleListView.undelegateEvents();
            }

            this.roleListView = new app.RoleListView();

            // Render list role
            this.roleListView.render();
        },

        /**
        * role create
        */
        getRoleCreate : function() {
            this.roleModel = new app.RoleModel();

            // Render create view role
            this.roleCreateEditView = new app.RoleCreateEditView({
                model: this.roleModel,
                parameters: {
                    id: ''
                }
            });

            this.roleCreateEditView.render();
        },

        /**
        * role edit
        */
        getRoleEdit: function(role){
            this.roleModel = new app.RoleModel();
            this.roleModel.set( {'id': role}, {'silent':true} );

            // Render list role
            this.roleCreateEditView = new app.RoleCreateEditView({
                model: this.roleModel,
                collection: this.usersRoleList,
                parameters: {
                    role: role
                }
            });

            // Collection users
            this.usersRoleList.fetch( {data: {role: role}, reset: true} );

            // Render list user role
            this.roleCreateEditView.render();
        },

        /**
        * get Channel
        */
        getChannelMain: function(){

            if ( this.channelListView instanceof Backbone.View ){
                this.channelListView.stopListening();
                this.channelListView.undelegateEvents();
            }

            this.channelListView = new app.ChannelListView();

            // Render list role
            this.channelListView.render();
        },

        /**
        * Channel create
        */
        getChannelCreate : function() {
            this.channelModel = new app.ChannelModel();

            // Render create view role
            this.channelCreateEditView = new app.ChannelCreateEditView({
                model: this.channelModel,
                parameters: {
                    codigo_canal: ''
                }
            });

            this.channelCreateEditView.render();
        },

        /**
        * Channel edit
        */
        getChannelEdit: function(channel, queryString){
            var queries = this.parseQueryString(queryString);

            var parameters = {
                dataFilter: queries
            };

            this.channelModel = new app.ChannelModel();
            this.channelModel.set( {'codigo_canal': channel}, {'silent':true} );

            // Render channel
            this.channelCreateEditView = new app.ChannelCreateEditView({
                model: this.channelModel,
                collection: this.channelUsersList,
                parameters: parameters
            });

            // Render channel
            this.channelCreateEditView.render();
        },

        /**
        * get Category
        */
        getCategoryMain: function(){

            if ( this.categorylListView instanceof Backbone.View ){
                this.categorylListView.stopListening();
                this.categorylListView.undelegateEvents();
            }

            this.categorylListView = new app.CategoyListView();

            // Render list role
            this.categorylListView.render();
        },

        /**
        * Category create
        */
        getCategoryCreate : function() {
            this.channelCategoryModel = new app.ChannelCategoryModel();

            // Render create view role
            this.categoryCreateEditView = new app.CategoryCreateEditView({
                model: this.channelCategoryModel,
                parameters: {
                    codigo_categoria_canal: ''
                }
            });

            this.categoryCreateEditView.render();
        },

        /**
        * Category edit
        */
        getCategoryEdit: function(category){
            this.channelCategoryModel = new app.ChannelCategoryModel();
            this.channelCategoryModel.set( {'codigo_categoria_canal': category}, {'silent':true} );

            // Render category
            this.categoryCreateEditView = new app.CategoryCreateEditView({
                model: this.channelCategoryModel,
                parameters: {
                    codigo_categoria_canal: category
                }
            });

            // Render category
            this.categoryCreateEditView.render();
        },

        /**
        * get Mentor
        */
        getMentorMain: function(){

            if ( this.mentorListView instanceof Backbone.View ){
                this.mentorListView.stopListening();
                this.mentorListView.undelegateEvents();
            }

            this.mentorListView = new app.MentorListView();

            // Render list mentoring
            this.mentorListView.render();
        },

        /**
        * show view in DetailMentor
        * @param String show
        */
        getMentor: function (mentor) {

            this.mentorDetailView = new app.MentorDetailView({
                parameters: {
                    codigo_asesoria: mentor
                }
            });

            this.mentorDetailView.render();
        },

        /**
        * get Mentors
        */
        getMentorsMain: function(){

            if ( this.mentorsListView instanceof Backbone.View ){
                this.mentorsListView.stopListening();
                this.mentorsListView.undelegateEvents();
            }

            this.mentorsListView = new app.MentorsListView();

            // Render list mentoring
            this.mentorsListView.render();
        },

        /**
        * get Form
        */
        getFormMain: function(){
            if ( this.formListView instanceof Backbone.View ){
                this.formListView.stopListening();
                this.formListView.undelegateEvents();
            }

            this.formListView = new app.FormListView();

            // Render list role
            this.formListView.render();
        },

        /**
        * form create
        */
        getFormCreate : function() {
            this.formModel = new app.FormModel();

            // create view form
            this.formCreateEditView = new app.FormCreateEditView({
                model: this.formModel
            });

            this.formCreateEditView.render();

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.formModel,
                formCreate: this.formCreateEditView.$formCreate,
                nameField: "respuesta_encuesta"
            }, null), document.getElementById('form-project-editor'));
        },

        /**
        * form edit
        */
        getFormEdit : function(form) {
            this.formModel = new app.FormModel();
            this.formModel.set( {codigo_encuesta: form}, {silent: true} );

            if ( this.formCreateEditView instanceof Backbone.View ){
                this.formCreateEditView.stopListening();
                this.formCreateEditView.undelegateEvents();
            }

            // create view form
            this.formCreateEditView = new app.FormCreateEditView({
                model: this.formModel
            });
            this.formModel.fetch();

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.formModel,
                formCreate: this.formCreateEditView.$formCreate,
                nameField: "respuesta_encuesta"
            }, null), document.getElementById('form-project-editor'));
        },

        /**
        * show view in DetailForm
        * @param String show
        */
        getForm: function (survey) {
            this.formModel = new app.FormModel();
            this.formModel.idAttribute = 'codigo_encuesta';
            this.formModel.set( {'codigo_encuesta': survey}, {'silent':true} );

            if ( this.formDetailView instanceof Backbone.View ){
                this.formDetailView.stopListening();
                this.formDetailView.undelegateEvents();
            }

            this.formDetailView = new app.FormDetailView( {
                model: this.formModel
            });
            // Render list anwers
            // this.formDetailView.render();
            this.formModel.fetch();
        },

        /**
        * notification output
        */
        getNotificationOutput : function() {

            // create view form
            this.outputCreateEditView = new app.OutputCreateEditView();
            this.outputCreateEditView.render();
        },

        /**
        * get event
        */
        getEventMain: function(){
            if ( this.eventListView instanceof Backbone.View ){
                this.eventListView.stopListening();
                this.eventListView.undelegateEvents();
            }

            this.eventListView = new app.EventListView();

            // Render list role
            this.eventListView.render();
        },

        /**
        * event create
        */
        getEventCreate : function() {
            this.eventModel = new app.EventModel();

            // create view form
            this.eventCreateEditView = new app.EventCreateEditView({
                model: this.eventModel
            });

            this.eventCreateEditView.render();

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.eventModel,
                formCreate: this.eventCreateEditView.$formCreate,
                nameField: "descripcion_evento"
            }, null), document.getElementById('event-project-editor'));
        },

        /**
        * event edit
        */
        getEventEdit : function(event) {
            this.eventModel = new app.EventModel();
            this.eventModel.set( {'codigo_evento': event}, {'silent':true} );

            this.eventOrganizersList = new app.EventOrganizersList();

            // create view event
            this.eventCreateEditView = new app.EventCreateEditView({
                model: this.eventModel,
                collection: this.eventOrganizersList
            });

            // Collection event organizers
            this.eventOrganizersList.fetch( {data: {evento: event}, reset: true} );

            this.eventCreateEditView.render();

            ReactDOM.render(React.createElement(ProjectEditor, {
                content: this.eventModel,
                formCreate: this.eventCreateEditView.$formCreate,
                nameField: "descripcion_evento"
            }, null), document.getElementById('event-project-editor'));
        },

        /**
        * List professions
        */
        getProfessionMain : function() {
            if ( this.professionsView instanceof Backbone.View ){
                this.professionsView.stopListening();
                this.professionsView.undelegateEvents();
            }

            this.professionsView = new app.ProfessionsListView();

            // Render list professions
            this.professionsView.render();
        },

        /**
        * Profession create
        */
        getProfessionCreate : function() {
            this.professionModel = new app.ProfessionModel();

            // Render create view profession
            this.professionCreateEditView = new app.ProfessionCreateEditView({
                model: this.professionModel
            });

            this.professionCreateEditView.render();
        },

        /**
        * Profession edit
        */
        getProfessionEdit: function(profession){
            this.professionModel = new app.ProfessionModel();
            this.professionModel.set( {'codigo_profesion_persona': profession}, {'silent':true} );

            // Render list profession
            this.professionCreateEditView = new app.ProfessionCreateEditView({
                model: this.professionModel,
                parameters: {
                    profession: profession
                }
            });

            // Render list user profession
            this.professionCreateEditView.render();
        },

        /**
        * List occupations
        */
        getOccupationMain : function() {
            if ( this.occupationsView instanceof Backbone.View ){
                this.occupationsView.stopListening();
                this.occupationsView.undelegateEvents();
            }

            this.occupationsView = new app.OccupationsListView();

            // Render list occupations
            this.occupationsView.render();
        },

        /**
        * Occupation create
        */
        getOccupationCreate : function() {
            this.occupationModel = new app.OccupationModel();

            // Render create view occupation
            this.occupationCreateEditView = new app.OccupationCreateEditView({
                model: this.occupationModel
            });

            this.occupationCreateEditView.render();
        },

        /**
        * Occupation edit
        */
        getOccupationEdit: function(occupation){
            this.occupationModel = new app.OccupationModel();
            this.occupationModel.set( {'codigo_ocupacion_persona': occupation}, {'silent':true} );

            // Render list occupation
            this.occupationCreateEditView = new app.OccupationCreateEditView({
                model: this.occupationModel,
                parameters: {
                    occupation: occupation
                }
            });

            // Render list user occupation
            this.occupationCreateEditView.render();
        },

        /**
        * List industries
        */
        getIndustryMain : function() {
            if ( this.industriesView instanceof Backbone.View ){
                this.industriesView.stopListening();
                this.industriesView.undelegateEvents();
            }

            this.industriesView = new app.IndustriesListView();

            // Render list industries
            this.industriesView.render();
        },

        /**
        * Industry create
        */
        getIndustryCreate : function() {
            this.industryModel = new app.IndustryModel();

            // Render create view industry
            this.industryCreateEditView = new app.IndustryCreateEditView({
                model: this.industryModel
            });

            this.industryCreateEditView.render();
        },

        /**
        * Industry edit
        */
        getIndustryEdit: function(industry){
            this.industryModel = new app.IndustryModel();
            this.industryModel.set( {'codigo_categoria_proyecto': industry}, {'silent':true} );

            // Render list industry
            this.industryCreateEditView = new app.IndustryCreateEditView({
                model: this.industryModel,
                parameters: {
                    industry: industry
                }
            });

            // Render list user industry
            this.industryCreateEditView.render();
        },

        /**
        * List Projects
        */
        getProjectMain : function() {
            if ( this.projectsView instanceof Backbone.View ){
                this.projectsView.stopListening();
                this.projectsView.undelegateEvents();
            }

            this.projectsView = new app.ProjectsListView();

            // Render list ProjectStages
            this.projectsView.render();
        },

        /**
        * List Project Stages
        */
        getProjectStagesMain : function() {
            if ( this.projectStagesView instanceof Backbone.View ){
                this.projectStagesView.stopListening();
                this.projectStagesView.undelegateEvents();
            }

            this.projectStagesView = new app.ProjectStagesListView();

            // Render list ProjectStages
            this.projectStagesView.render();
        },

        /**
        * Project stage create
        */
        getProjectStageCreate : function() {
            this.projectStageModel = new app.ProjectStageModel();

            // Render create view project stage
            this.projectStageCreateEditView = new app.ProjectStageCreateEditView({
                model: this.projectStageModel
            });

            this.projectStageCreateEditView.render();
        },

        /**
        * Project stage edit
        */
        getProjectStageEdit: function(stage){
            this.projectStageModel = new app.ProjectStageModel();
            this.projectStageModel.set( {'codigo_etapa_proyecto': stage}, {'silent':true} );

            // Render list stage
            this.projectStageCreateEditView = new app.ProjectStageCreateEditView({
                model: this.projectStageModel,
                parameters: {
                    stage: stage
                }
            });

            // Render list project stage
            this.projectStageCreateEditView.render();
        },

        /**
        * get Evaluation
        */
        getMarketplaceEvaluation: function(compra){
            this.evaluationPurchaseModel = new app.EvaluationPurchaseModel();
            this.evaluationPurchaseModel.idAttribute = 'codigo_compra';
            this.evaluationPurchaseModel.set({'codigo_compra': compra}, {'silent': true});

            if(this.marketplaceEvaluationView instanceof Backbone.View){
                this.marketplaceEvaluationView.stopListening();
                this.marketplaceEvaluationView.undelegateEvents();
            }

            this.marketplaceEvaluationView = new app.MarketplaceEvaluationView({model: this.evaluationPurchaseModel});
            this.evaluationPurchaseModel.fetch();
        },

        /**
        * get marketplace assignments
        */
        getMarketplaceAssignmentsMain: function () {

            this.marketplaceAssignmentsView.render();
        },

        /**
        * get marketplace assignment detail
        */
        getMarketplaceAssignment: function (assignment) {
            this.MarketplaceAssignmentView = new app.MarketplaceAssignmentDetailView({
                parameters: {
                    codigo_registro_fase: assignment
                }
            });
            this.MarketplaceAssignmentView.render();
        },

        /**
        * get marketplace assignments
        */
        getMarketplaceVouchers: function () {

            this.marketplaceVouchersView.render();
        },

        /**
        * get marketplace voucher detail
        */
        getMarketplaceVoucher: function (vouchers) {

            this.MarketplaceVoucherView = new app.MarketplaceVoucherDetailView({
                parameters: {
                    codigo_detalle_voucher: vouchers
                }
            });
            this.MarketplaceVoucherView.render();
        },

        /**
        * get Forum Category
        */
        getForoCategoryMain: function(){
            // Course Themes Resources
            this.forumCategoriesList = new app.ForumCategoriesList();

            if ( this.forumCategorylListView instanceof Backbone.View ){
                this.forumCategorylListView.stopListening();
                this.forumCategorylListView.undelegateEvents();
            }

            this.forumCategorylListView = new app.ForumCategoriesListView({
                collection: this.forumCategoriesList,
                parameters: {
                    //
                }
			});
            this.forumCategorylListView.trigger('getdata');

            // Render list category
            this.forumCategorylListView.render();
        }
    }) );

})(jQuery, this, this.document);

/**
* Init Class
*/

/*global*/
var app = app || {};

(function ($, window, document, undefined) {

    var InitComponent = function(){

        //Init Attributes
        $.ajaxSetup({
            cache: false, 
            headers: {
                'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
            }
        });
    }

    InitComponent.prototype = {

        /**
        * Constructor or Initialize Method
        */
        initialize: function () {
            //Initialize
            this.initApp();
            this.select2Trigger();
            this.datepickerTrigger();
            this.datetimepickerTrigger();
            this.autosizeTrigger();
            this.icheckTrigger();
            this.validateForm();
            this.editingForm();
            this.configSidemenu();
			this.disabledButton();
			this.configEllipsis();
			this.configCollapse();
			this.configNestable();
			this.spinnerTrigger();
			this.multiselectTrigger();
			this.colorpickerTrigger();
        },

        /**
        * Init Backbone Application
        */
        initApp: function () {
            window.app.AppRouter.start({ pushState: true });
        },

        /**
        * icheck trigger plugin
        */
        icheckTrigger: function () {
            var config = {
                'table input[type=checkbox], table input[type=radio]': {
                    checkboxClass: 'icheckbox_flat-green',
                    radioClass: 'iradio_flat-green'
                },
                'input.flat': {
                    checkboxClass: 'icheckbox_flat-green',
                    radioClass: 'iradio_flat-green'
                }
            };

            for (var selector in config) {

                $(selector).each(function (index, el) {
                    var $el = $(el);

                    if($el.data('iCheck') == undefined) {
                        $el.iCheck(config[selector]);
                    }
                });
            }
        },

        /**
        * init select2 plugin
        */
        select2Trigger: function () {

			var _this = this,
				config = {
				  '.choice-select' : {language:"es", placeholder:'Seleccione una opción'},
				  '.choice-select-deselect'  : {language:"es", placeholder:'Seleccione una opción', allowClear: true},
				  '.choice-select-no-single' : {},
				  '.choice-select-multiple': {},
				  '.choice-select-autocomplete': {
					language: "es",
                    allowClear: true,
					placeholder:'Seleccione una opción',
					ajax: {
                        delay: 250,
						data: function (params) {
                            return {
								q: params.term,
								page: params.page,
                                denied:  $(this).data('denied'),
                                lang:  $(this).data('lang'),
                                data: $(this).data('param')
							};
						},
						processResults: function (data, params) {
							params.page = params.page || 1;
							return {
								results: data,
								pagination: {
									more: (params.page * 30) < data.total_count
								}
							};
						},
						escapeMarkup: function (markup) { return markup; },
						cache: true,
						minimumInputLength: 1
					}
				  }
				};

			// Instance selects to choice plugin
			for (var selector in config){

				$(selector).each(function(index, el) {
					var $el = $(el);

					if( $el.data('select2') == undefined ){
						$el.select2(config[selector]);

						$el.on('select2:open', function (evt) {
							var elSelect = $(evt.target);
							var w = elSelect.next('.select2-container').css('width');

							$('.select2-dropdown').css('min-width', w);
						});

                        // set default option
                        if(selector == '.choice-select-autocomplete') {

                            var initialId = $el.data('initial-value');
                            var $option = null;

                            if(initialId) {
                                var ajaxOptions = $el.data('select2').dataAdapter.ajaxOptions;

                                $option = $('<option selected>Loading...</option>').val(initialId);
                                $el.append($option).trigger('change');

                                $.get( ajaxOptions.url, {id:initialId}, function(data) {
                                    $option.text(data[0].text).val(data[0].id);
                                    $option.removeData();
                                    $el.trigger('change');
                                });
                            }

                            $el.off('select2:unselect')
                            $el.on('select2:unselect', function (event) {
                                var $option = $('<option value="" selected></option>');
                                var $selected = $(event.target);

                                $selected.find('option:selected')
                                .remove()
                                .end()
                                .append($option)
                                .trigger('change');

                            });
                        }
					}
				});
			}
		},


        /**
        * Trigger datepicker plugin
        */
        datepickerTrigger: function () {

            var config = {
                '.datepicker' : {
                    startDate: new Date(),
                    minDate: new Date(),
                    singleDatePicker: true,
                    autoUpdateInput: false,
                    locale: {
                        format: 'YYYY-MM-DD',
                        cancelLabel: 'Clear'
                    }
                }
            };

            $('.datepicker').on('apply.daterangepicker', function(ev, picker) {
                $(this).val(picker.startDate.format('YYYY-MM-DD'));
            });

            $('.datepicker').on('cancel.daterangepicker', function(ev, picker) {
                $(this).val('');
            });

            // set Date Range Picker
            for (var selector in config){
                $(selector).each(function(index, el) {
                    var $el = $(el);

                    if( $el.data('daterangepicker') === undefined ){
                        $el.daterangepicker(config[selector]);

                        $el.on('apply.daterangepicker', function (ev, picker) {
                            $el.parsley().validate();
                        });
                    }
                });
            }
        },

        /**
        * Trigger date time picker
        */
        datetimepickerTrigger: function () {
            var config = {
                '.datetimepicker' : {
                    format: 'LT'
                }
            };

            for (var selector in config){
                $(selector).each(function(index, el) {
                    var $el = $(el);
                    if( $el.data('DateTimePicker') === undefined ){
                        $el.datetimepicker(config[selector]);

                        $el.on('apply.DateTimePicker', function (ev, picker) {
                            $el.parsley().validate();
                        });
                    }
                });
            }
        },

        /**
        * Trigger autosize plugin
        */
        autosizeTrigger: function () {

            autosize($('.resizable_textarea'));
        },

        /**
        * validate forms
        */
        validateForm: function () {
            // initialize the function
            _.extend(validator.message, {
                invalid         : 'campo incorrecto',
                empty           : 'campo obligatorio',
                min             : 'el campo es muy corto',
                max             : 'el campo es muy largo',
                number_min      : 'demasiado bajo',
                number_max      : 'demasiado alto',
                url             : 'URL incorrecta',
                number          : 'no es un numero',
                email           : 'dirección de email incorrecta',
                email_repeat    : 'los emails no coinciden',
                password_repeat : 'las contraseñas no coinciden',
                repeat          : 'no coincide',
                complete        : 'El campo no esta completo',
                select          : 'por favor seleccione una opción'
            });

            // validate a field on "blur" event, a 'select' on 'change' event & a '.reuired' classed multifield on 'keyup':
            $(document)
                .on('blur', 'form:not([data-parsley-validate]) input[required], form:not([data-parsley-validate]) input.optional, form:not([data-parsley-validate]) select.required', validator.checkField)
                .on('change', 'form:not([data-parsley-validate]) select.required', validator.checkField)
                .on('keypress', 'form:not([data-parsley-validate]) input[required][pattern]', validator.checkField);

            $(document).on('keyup blur', '.multi.required input', function() {
                validator.checkField.apply( $(this).siblings().last()[0] );
            });

            // validate with parsleyjs
            if( _.has($.fn, 'parsley') ) {
                // excluded and include fields for validation
                window.Parsley.options['excluded'] = 'input[type=button], input[type=submit], input[type=reset], :not([name])';
                window.Parsley.options['inputs'] = 'input, textarea, select, input[type=hidden], :hidden';

                $.listen('parsley:field:validate', function(event) {
                    var $parentForm = event.$element.closest('form');

                    validateFront($parentForm);
                });
                $(document)
                    .on('click', 'form:submit', function (event) {
                        var $parentForm = $(event.target).closest('form');

                        $parentForm.parsley().validate();
                        validateFront($parentForm);
                    })
                    .on('blur', 'form input[required], form textarea[required], form select[required]', function (event) {
                        var $fieldValid = $(event.target);

                        $fieldValid.parsley().validate();
                    })
                    .on('change', 'form select[required]', function (event) {
                        var $fieldValid = $(event.target);

                        $fieldValid.parsley().validate();
                    })
                    .on('keypress', 'form input[required][pattern]', function (event) {
                        var $fieldValid = $(event.target);

                        $fieldValid.parsley().validate();
                    });

                var validateFront = function($form) {
                    if ( true === $form.parsley().isValid() ) {
                        $('.bs-callout-info').removeClass('hidden');
                        $('.bs-callout-warning').addClass('hidden');
                    } else {
                        $('.bs-callout-info').addClass('hidden');
                        $('.bs-callout-warning').removeClass('hidden');
                    }
                };
                try {
                    hljs.initHighlightingOnLoad();
                } catch (err) {}
            }
        },

        /**
        * Trigger wysiwyg plugin
        */
        wysiwygTrigger: function () {

            function initToolbarBootstrapBindings() {
              var fonts = ['Serif', 'Sans', 'Arial', 'Arial Black', 'Courier',
                  'Courier New', 'Comic Sans MS', 'Helvetica', 'Impact', 'Lucida Grande', 'Lucida Sans', 'Tahoma', 'Times',
                  'Times New Roman', 'Verdana'
                ],
                fontTarget = $('[title=Font]').siblings('.dropdown-menu');
              $.each(fonts, function(idx, fontName) {
                fontTarget.append($('<li><a data-edit="fontName ' + fontName + '" style="font-family:\'' + fontName + '\'">' + fontName + '</a></li>'));
              });
              $('a[title]').tooltip({
                container: 'body'
              });
              $('.dropdown-menu input').click(function() {
                  return false;
                })
                .change(function() {
                  $(this).parent('.dropdown-menu').siblings('.dropdown-toggle').dropdown('toggle');
                })
                .keydown('esc', function() {
                  this.value = '';
                  $(this).change();
                });

              $('[data-role=magic-overlay]').each(function() {
                var overlay = $(this),
                  target = $(overlay.data('target'));
                overlay.css('opacity', 0).css('position', 'absolute').offset(target.offset()).width(target.outerWidth()).height(target.outerHeight());
              });

              if ("onwebkitspeechchange" in document.createElement("input")) {
                var editorOffset = $('#editor').offset();

                $('.voiceBtn').css('position', 'absolute').offset({
                  top: editorOffset.top,
                  left: editorOffset.left + $('#editor').innerWidth() - 35
                });
              } else {
                $('.voiceBtn').hide();
              }
            }

            function showErrorAlert(reason, detail) {
              var msg = '';
              if (reason === 'unsupported-file-type') {
                msg = "Unsupported format " + detail;
              } else {
                console.log("error uploading file", reason, detail);
              }
              $('<div class="alert"> <button type="button" class="close" data-dismiss="alert">&times;</button>' +
                '<strong>File upload error</strong> ' + msg + ' </div>').prependTo('#alerts');
            }

            initToolbarBootstrapBindings();

            $('#editor').wysiwyg({
              fileUploadError: showErrorAlert
            });

            window.prettyPrint;
            prettyPrint();
        },

        /**
		* functionality of editable form
		*/
		editingForm: function () {

			$(document).on('click', '.editable-item .field-for-edit > p, .editable-item .field-for-edit .prepared-to-edit', function (event) {
				event.preventDefault();

				var $fieldEditing = $(event.currentTarget);
				$fieldEditing.parents('.editable-item').addClass('editing');
				$fieldEditing.parents('.editable-item').find('.edit-field-text').focus();
			});

            $(document).on('click', '.editable-item .edit-field-button', function(event) {
				event.preventDefault();

				var $fieldButton = $(event.currentTarget);
				$fieldButton.parents('.editable-item').addClass('editing');
				$fieldButton.parents('.editable-item').find('.edit-field-text').focus();
			});

			$(document).on('keydown', '.field-editing .edit-field-text', function(event) {

				if (event.which === 27 || event.type == 'focusout' ) {

					var $fieldOut = $(event.target);
					$fieldOut.parents('.editable-item').removeClass('editing');
				}
			});

			$(document).on('click', '.editable-item .close-editing', function (event) {
				event.preventDefault();

				var $fieldOut = $(event.currentTarget);
				$fieldOut.parents('.editable-item').removeClass('editing');
			});
		},

        /**
        * config side menu
        */
        configSidemenu: function () {
            if(Backbone && Backbone.history) {
                window.CURRENT_URL = window.Misc.urlFull( Backbone.history.fragment.split('/', 2).join('/') );
            }
        },

        /**
		* disabled button
		*/
		disabledButton: function () {
			$(document).on('click focus', 'button.disabled, .button.disabled, a.disabled', null, function(e) {

				e.preventDefault();
				e.stopPropagation();
				e.stopImmediatePropagation();

				return false;
			});
		},

        /**
		* Trigger Ellipsis plugin config
		*/
		configEllipsis: function () {
			var config = {
				'.ellipsis': {}
			};

			for (var selector in config) {

				$(selector).each(function(index, el) {
					var $el = $(el);

					if( $el.data('dotdotdot') == undefined ){
						$el.dotdotdot(config[selector]);
					}
				});
			}
		},

        /**
        * Trigger Collapse config
        */
        configCollapse: function () {
            $(document).on('show.bs.collapse', function (e) {
                $(e.target).parent().find('.collaps-arrow').removeClass('fa-chevron-right')
                $(e.target).parent().find('.collaps-arrow').addClass('fa-chevron-down')
			});

            $(document).on('hide.bs.collapse', function (e) {
                $(e.target).parent().find('.collaps-arrow').removeClass('fa-chevron-down')
                $(e.target).parent().find('.collaps-arrow').addClass('fa-chevron-right')
			});
        },

        /*
        * Nestable config
        */
        configNestable: function () {
            $('.dd').nestable();
        },

        /**
		* spinner for text fields
		*/
		spinnerTrigger: function () {
			var config = {
				'.spinner-currency' : {
					step: 5,
					start: 1000,
					min: 0,
					numberFormat: "C",
					culture: 'es-CO',
					currency: 'COP'
				},
				'.spinner-quantity': {
					step: 1,
					start: 1,
					min: 0,
					numberFormat: "n"
				}
			};

			for (var selector in config) {

				$(selector).each(function(index, el) {

				});
			}
		},

        /*
        * multi-select
        */
        multiselectTrigger: function () {

            var setPostXhr = function (toUrl, sendData, method) {
                toUrl || (toUrl = '');
                method || (method = 'POST');
                sendData || (sendData = {});

                $.ajax({
                    method: method,
                    url: window.Misc.urlFull(toUrl),
                    data: {id: id, data: sendData},
                    success: function(data) {
                        // response success or error
                        if( data.success !== undefined ){
                            if( data.success ){
                                window.Misc.showAlertBox({
                                    text: data.message,
                                    type: 'success',
                                    closeTime: 3000
                                });
                            }else{
                                window.Misc.showAlertBox({
                                    text: data.errors,
                                    type: 'alert',
                                    closeTime: 3000
                                });
                            }
                        }
                    }
                });
            }

            var id, toUrl,
            sendData = {};

            var config = {
                '.keepOrder' : {
                    keepOrder: true,
                },
                '.selectableOptgroup' : {
                    selectableOptgroup: true,
                }
            };

            for (var selector in config) {
                $(selector).each(function(index, el) {
                    var $el = $(el);
                    if( $el.data('multiSelect') === undefined ){
                        if( $el.hasClass('keepOrder') ) {

                            _.extend(config[selector], {
                                afterSelect: function(values){
                                    toRoute = $el.data('route');
                                    sendData.data_id = $el.data('id');
                                    sendData.option_id = values[0];
                                    sendData.data_param = $el.data('param');
                                    setPostXhr(Route.route( toRoute + '.index' ), sendData);
                                },
                                afterDeselect: function(values){

                                    var method = 'DELETE',
                                        toRoute = $el.data('route'),
                                        params = {};

                                    if(!_.isUndefined($el.data('params'))){
                                        var dataParams = JSON.parse(JSON.stringify($el.data('params'))),

                                        params = _.mapObject(dataParams, function (param) {
                                            return values[param];
                                        });
                                    }else{
                                        params[toRoute] = values[0];
                                    }

                                    sendData.data_id = $el.data('id');
                                    sendData.data_param = $el.data('param');

                                    setPostXhr(Route.route( toRoute  + '.destroy', params  ), sendData, method);
                                }
                            })
                        }

                        if( $el.hasClass('selectableOptgroup') ) {
                            _.extend(config[selector], {
                                afterSelect: function(values){
                                toRoute = $el.data('route');
                                sendData.data_id = $el.data('id');
                                sendData.option_id = values;
                                setPostXhr(Route.route( toRoute + '.index' ), sendData);
                                },
                                afterDeselect: function(values){
                                    var method = 'DELETE',
                                        toRoute = $el.data('route'),
                                        params = {};

                                    if(!_.isUndefined($el.data('params'))){
                                        var dataParams = JSON.parse(JSON.stringify($el.data('params'))),

                                        params = _.mapObject(dataParams, function (param) {
                                            return values[param];
                                        });
                                    }else{
                                        params[toRoute] = values[0];
                                    }

                                    sendData.data_id = $el.data('id');
                                    sendData.option_id = values;
                                    setPostXhr(Route.route( toRoute  + '.destroy', params  ), sendData, method);
                                }
                            })
                        }

                        $el.multiSelect(config[selector]);
                    }
                });
            }
        },

        /*
        * colorpicker
        */
        colorpickerTrigger: function () {
            $('.sample-selector').colorpicker({
                format: "hex",
                colorSelectors: {
                    'black': '#000000',
                    'white': '#ffffff',
                    'red': '#FF0000',
                    'default': '#777777',
                    'primary': '#337ab7',
                    'success': '#5cb85c',
                    'info': '#5bc0de',
                    'warning': '#f0ad4e',
                    'danger': '#d9534f'
                }
            });
        }
    };

    // load plugin currency
    // --------------------
    !(function () {
        window.copCurrencyF = wNumb({
            mark: ',',
            thousand: '.',
            decimals: 0,
            prefix: '$',
            negativeBefore: '- '
        });
        window.dolarCurrencyF = wNumb({
            mark: '.',
            thousand: ',',
            decimals: 0,
            prefix: 'USD ',
            negativeBefore: '- '
        });
    })();

    //Init App Components
    //-----------------------
    $(function() {
        window.initComponent = new InitComponent();
        window.initComponent.initialize();
    });

})(jQuery, this, this.document);

/**
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

var CURRENT_URL = window.location.href.split('?')[0],
    $BODY = $('body'),
    $MENU_TOGGLE = $('#menu_toggle'),
    $SIDEBAR_MENU = $('#sidebar-menu'),
    $SIDEBAR_FOOTER = $('.sidebar-footer'),
    $LEFT_COL = $('.left_col'),
    $RIGHT_COL = $('.right_col'),
    $NAV_MENU = $('.nav_menu'),
    $FOOTER = $('footer');

// Sidebar
$(document).ready(function() {
    // TODO: This is some kind of easy fix, maybe we can improve this
    var setContentHeight = function () {
        // reset height
        $RIGHT_COL.css('min-height', $(window).height());

        var bodyHeight = $BODY.outerHeight(),
            footerHeight = $BODY.hasClass('footer_fixed') ? 0 : $FOOTER.height(),
            leftColHeight = $LEFT_COL.eq(1).height() + $SIDEBAR_FOOTER.height(),
            contentHeight = bodyHeight < leftColHeight ? leftColHeight : bodyHeight;

        // normalize content
        contentHeight -= $NAV_MENU.height() + footerHeight;

        $RIGHT_COL.css('min-height', contentHeight);
    };

    $SIDEBAR_MENU.find('a').on('click', function(ev) {
        var $li = $(this).parent();

        if ($li.is('.active')) {
            $li.removeClass('active active-sm');
            $('ul:first', $li).slideUp(function() {
                setContentHeight();
            });
        } else {
            // prevent closing menu if we are on child menu
            if (!$li.parent().is('.child_menu')) {
                $SIDEBAR_MENU.find('li').removeClass('active active-sm');
                $SIDEBAR_MENU.find('li ul').slideUp();
            }
            
            $li.addClass('active');

            $('ul:first', $li).slideDown(function() {
                setContentHeight();
            });
        }
    });

    // toggle small or large menu
    $MENU_TOGGLE.on('click', function() {
        if ($BODY.hasClass('nav-md')) {
            $SIDEBAR_MENU.find('li.active ul').hide();
            $SIDEBAR_MENU.find('li.active').addClass('active-sm').removeClass('active');
        } else {
            $SIDEBAR_MENU.find('li.active-sm ul').show();
            $SIDEBAR_MENU.find('li.active-sm').addClass('active').removeClass('active-sm');
        }

        $BODY.toggleClass('nav-md nav-sm');

        setContentHeight();
    });

    // check active menu
    $SIDEBAR_MENU.find('a[href="' + CURRENT_URL + '"]').parent('li').addClass('current-page');

    $SIDEBAR_MENU.find('a').filter(function () {
        return this.href == CURRENT_URL;
    }).parent('li').addClass('current-page').parents('ul').slideDown(function() {
        setContentHeight();
    }).parent().addClass('active');

    // recompute content when resizing
    $(window).smartresize(function(){  
        setContentHeight();
    });

    setContentHeight();

    // fixed sidebar
    if ($.fn.mCustomScrollbar) {
        $('.menu_fixed').mCustomScrollbar({
            autoHideScrollbar: true,
            theme: 'minimal',
            mouseWheel:{ preventDefault: true }
        });
    }
});
// /Sidebar

// Panel toolbox
$(document).ready(function() {
    $('.collapse-link').on('click', function() {
        var $BOX_PANEL = $(this).closest('.x_panel'),
            $ICON = $(this).find('i'),
            $BOX_CONTENT = $BOX_PANEL.find('.x_content');
        
        // fix for some div with hardcoded fix class
        if ($BOX_PANEL.attr('style')) {
            $BOX_CONTENT.slideToggle(200, function(){
                $BOX_PANEL.removeAttr('style');
            });
        } else {
            $BOX_CONTENT.slideToggle(200); 
            $BOX_PANEL.css('height', 'auto');  
        }

        $ICON.toggleClass('fa-chevron-up fa-chevron-down');
    });

    $('.close-link').click(function () {
        var $BOX_PANEL = $(this).closest('.x_panel');

        $BOX_PANEL.remove();
    });
});
// /Panel toolbox

// Tooltip
$(document).ready(function() {
    $('[data-toggle="tooltip"]').tooltip({
        container: 'body'
    });
});
// /Tooltip

// Progressbar
if ($(".progress .progress-bar")[0]) {
    $('.progress .progress-bar').progressbar();
}
// /Progressbar

// Switchery
$(document).ready(function() {
    if ($(".js-switch")[0]) {
        var elems = Array.prototype.slice.call(document.querySelectorAll('.js-switch'));
        elems.forEach(function (html) {
            var switchery = new Switchery(html, {
                color: '#26B99A'
            });
        });
    }
});
// /Switchery

// iCheck
$(document).ready(function() {
    if ($("input.flat")[0]) {
        $(document).ready(function () {
            $('input.flat').iCheck({
                checkboxClass: 'icheckbox_flat-green',
                radioClass: 'iradio_flat-green'
            });
        });
    }
});
// /iCheck

// Table
$('table input').on('ifChecked', function () {
    checkState = '';
    $(this).parent().parent().parent().addClass('selected');
    countChecked();
});
$('table input').on('ifUnchecked', function () {
    checkState = '';
    $(this).parent().parent().parent().removeClass('selected');
    countChecked();
});

var checkState = '';

$('.bulk_action input').on('ifChecked', function () {
    checkState = '';
    $(this).parent().parent().parent().addClass('selected');
    countChecked();
});
$('.bulk_action input').on('ifUnchecked', function () {
    checkState = '';
    $(this).parent().parent().parent().removeClass('selected');
    countChecked();
});
$('.bulk_action input#check-all').on('ifChecked', function () {
    checkState = 'all';
    countChecked();
});
$('.bulk_action input#check-all').on('ifUnchecked', function () {
    checkState = 'none';
    countChecked();
});

function countChecked() {
    if (checkState === 'all') {
        $(".bulk_action input[name='table_records']").iCheck('check');
    }
    if (checkState === 'none') {
        $(".bulk_action input[name='table_records']").iCheck('uncheck');
    }

    var checkCount = $(".bulk_action input[name='table_records']:checked").length;

    if (checkCount) {
        $('.column-title').hide();
        $('.bulk-actions').show();
        $('.action-cnt').html(checkCount + ' Records Selected');
    } else {
        $('.column-title').show();
        $('.bulk-actions').hide();
    }
}

// Accordion
$(document).ready(function() {
    $(".expand").on("click", function () {
        $(this).next().slideToggle(200);
        $expand = $(this).find(">:first-child");

        if ($expand.text() == "+") {
            $expand.text("-");
        } else {
            $expand.text("+");
        }
    });
});

// NProgress
if (typeof NProgress != 'undefined') {
    $(document).ready(function () {
        NProgress.start();
    });

    $(window).load(function () {
        NProgress.done();
    });
}
/**
 * Resize function without multiple trigger
 * 
 * Usage:
 * $(window).smartresize(function(){  
 *     // code here
 * });
 */
(function($,sr){
    // debouncing function from John Hann
    // http://unscriptable.com/index.php/2009/03/20/debouncing-javascript-methods/
    var debounce = function (func, threshold, execAsap) {
      var timeout;

        return function debounced () {
            var obj = this, args = arguments;
            function delayed () {
                if (!execAsap)
                    func.apply(obj, args);
                timeout = null; 
            }

            if (timeout)
                clearTimeout(timeout);
            else if (execAsap)
                func.apply(obj, args);

            timeout = setTimeout(delayed, threshold || 100); 
        };
    };

    // smartresize 
    jQuery.fn[sr] = function(fn){  return fn ? this.bind('resize', debounce(fn)) : this.trigger(sr); };

})(jQuery,'smartresize');
//# sourceMappingURL=app.js.map
